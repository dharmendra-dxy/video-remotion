import React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../../font";
import { FlatAvatar } from "../../components/FlatAvatar";
import { MayaAvatar } from "../../components/MayaAvatar";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TimelineSpine } from "../../components/TimelineSpine";
import { TRUETYM_COLORS } from "../../theme";

const OE3PunchInInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..74): Phone slides in, thumb taps Punch In -> green ripple
  const phoneEnter = spring({ frame, fps, config: { damping: 16, stiffness: 140 } });
  const thumbMove = spring({ frame: frame - 12, fps, config: { damping: 15, stiffness: 165 } });
  const tapBounce = interpolate(frame, [28, 33, 39], [1, 0.91, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const punchedIn = frame >= 32;
  const rippleProg = interpolate(frame, [32, 64], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Phase 2 (70..202): 3-way split (Biometric · Geofence · Break Timer)
  const splitIn = interpolate(frame, [68, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const splitOut = interpolate(frame, [192, 212], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const splitOpacity = splitIn * splitOut;

  // Panel 1: Biometric scan line + checkmark
  const scanProg = interpolate(frame, [82, 122], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bioChecked = frame >= 124;

  // Panel 2: Geofence (Maya inside turns green; 1 outside turns amber)
  const geoMaya = spring({ frame: frame - 110, fps, config: { damping: 14, stiffness: 145 } });
  const geoOutside = frame >= 138;

  // Panel 3: Break timer starts & pauses
  const breakSec = Math.round(
    interpolate(frame, [130, 174], [0, 900], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const breakMin = String(Math.floor(breakSec / 60)).padStart(2, "0");
  const breakPaused = frame >= 176;

  // Phase 3 (202..285): Team board pull-back where Maya flips grey -> green: Present · 9:02 AM
  const boardEnter = spring({
    frame: frame - 204,
    fps,
    config: { damping: 16, stiffness: 135 },
  });
  const mayaFlip = frame >= 234;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: TRUETYM_COLORS.mintBg,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Persistent Spine (fades subtly behind wide split/board, stays anchored at center) */}
      <TimelineSpine
        activeNode="day2"
        opacity={splitOpacity > 0.1 || frame >= 202 ? 0.35 : 1}
      />

      {/* PHASE 1: Phone slides in on left of spine, thumb taps Punch In */}
      {frame < 84 && (
        <div
          style={{
            position: "absolute",
            left: 270,
            width: 370,
            height: 670,
            borderRadius: 50,
            backgroundColor: "#FFFFFF",
            border: `10px solid ${TRUETYM_COLORS.forest}`,
            boxShadow: "0 28px 72px rgba(28, 78, 57, 0.22)",
            padding: "30px 26px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 10,
            opacity: interpolate(frame, [66, 82], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(phoneEnter, [0, 1], [320, 0])}px)`,
          }}
        >
          <div style={{ width: 110, height: 16, borderRadius: 9999, backgroundColor: TRUETYM_COLORS.forest }} />
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 20, color: TRUETYM_COLORS.mutedInk }}>
              Day 2 · 09:02 AM
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 30, color: TRUETYM_COLORS.forest, marginTop: 6 }}>
              {punchedIn ? "Maya Punched In" : "Tap to Start Day"}
            </div>
          </div>

          <div style={{ position: "relative", width: 220, height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {punchedIn && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 9999,
                  border: `6px solid ${TRUETYM_COLORS.emerald}`,
                  transform: `scale(${interpolate(rippleProg, [0, 1], [1, 1.8])})`,
                  opacity: interpolate(rippleProg, [0, 1], [0.9, 0]),
                }}
              />
            )}
            <div
              style={{
                width: 204,
                height: 204,
                borderRadius: 9999,
                backgroundColor: punchedIn ? TRUETYM_COLORS.forest : TRUETYM_COLORS.emerald,
                border: `8px solid ${punchedIn ? TRUETYM_COLORS.lime : "#A7F3D0"}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${tapBounce})`,
              }}
            >
              {punchedIn ? (
                <svg width="86" height="86" viewBox="0 0 64 64">
                  <path d="M 14 33 L 27 46 L 51 19" fill="none" stroke={TRUETYM_COLORS.lime} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 28, color: "#FFFFFF" }}>
                  PUNCH IN
                </span>
              )}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <MayaAvatar size={56} status={punchedIn ? "green" : "neutral"} badge={punchedIn ? "check" : "none"} />
            <span style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 18, color: TRUETYM_COLORS.forest }}>
              {punchedIn ? "✓ Active · Site A" : "Site A · Ready"}
            </span>
          </div>

          <svg
            width="140"
            height="160"
            viewBox="0 0 150 170"
            style={{
              position: "absolute",
              right: -30,
              bottom: 90,
              opacity: interpolate(frame, [14, 24, 58, 70], [0, 1, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translate(${interpolate(thumbMove, [0, 1], [100, -75])}px, ${interpolate(thumbMove, [0, 1], [85, -48])}px) scale(${tapBounce})`,
            }}
          >
            <path d="M 48 24 C 34 24, 24 36, 26 52 L 42 150 L 128 150 L 116 62 C 110 42, 86 24, 48 24 Z" fill="#F5C6A5" stroke={TRUETYM_COLORS.forest} strokeWidth="4" />
            <ellipse cx="44" cy="42" rx="12" ry="14" fill="#FCE7D6" />
          </svg>
        </div>
      )}

      {/* PHASE 2: Three-way quick split (Biometric · Geofence · Break Timer) */}
      {splitOpacity > 0.01 && (
        <div
          style={{
            position: "relative",
            zIndex: 12,
            display: "grid",
            gridTemplateColumns: "repeat(3, 500px)",
            gap: 36,
            marginBottom: 68,
            opacity: splitOpacity,
          }}
        >
          {/* Split 1: Biometric Fingerprint Scan ✓ */}
          <div
            style={{
              height: 560,
              borderRadius: 34,
              backgroundColor: "#FFFFFF",
              border: `3px solid ${bioChecked ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder}`,
              boxShadow: "0 22px 60px rgba(28, 78, 57, 0.12)",
              padding: 36,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 28, color: TRUETYM_COLORS.forest }}>
              1. Biometric Scan
            </span>
            <div style={{ position: "relative", width: 220, height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="190" height="190" viewBox="0 0 120 120" fill="none">
                {[48, 38, 28, 18].map((r, idx) => (
                  <circle
                    key={r}
                    cx="60"
                    cy="60"
                    r={r}
                    stroke={bioChecked ? TRUETYM_COLORS.emerald : "#94B8A7"}
                    strokeWidth="5"
                    strokeDasharray={`${r * 4.2} ${12 + idx * 4}`}
                    strokeLinecap="round"
                  />
                ))}
              </svg>
              {!bioChecked && (
                <div
                  style={{
                    position: "absolute",
                    left: 16,
                    right: 16,
                    top: 25 + scanProg * 165,
                    height: 5,
                    borderRadius: 9999,
                    backgroundColor: TRUETYM_COLORS.lime,
                    boxShadow: "0 0 18px rgba(141, 227, 43, 0.9)",
                  }}
                />
              )}
              {bioChecked && (
                <div
                  style={{
                    position: "absolute",
                    right: 12,
                    bottom: 12,
                    width: 64,
                    height: 64,
                    borderRadius: 9999,
                    backgroundColor: TRUETYM_COLORS.forest,
                    border: `4px solid ${TRUETYM_COLORS.lime}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ color: TRUETYM_COLORS.lime, fontWeight: 800, fontSize: 32 }}>✓</span>
                </div>
              )}
            </div>
            <div
              style={{
                backgroundColor: bioChecked ? "#DCFCE7" : TRUETYM_COLORS.mintBg,
                color: TRUETYM_COLORS.forest,
                padding: "12px 26px",
                borderRadius: 9999,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 22,
              }}
            >
              {bioChecked ? "Identity Verified ✓" : "Scanning..."}
            </div>
          </div>

          {/* Split 2: Top-down Geofence (Maya green inside; 1 outside amber) */}
          <div
            style={{
              height: 560,
              borderRadius: 34,
              backgroundColor: "#FFFFFF",
              border: `3px solid ${TRUETYM_COLORS.emerald}`,
              boxShadow: "0 22px 60px rgba(28, 78, 57, 0.12)",
              padding: 36,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 28, color: TRUETYM_COLORS.forest }}>
              2. Geofenced Zone
            </span>
            <div
              style={{
                position: "relative",
                width: 390,
                height: 310,
                borderRadius: 24,
                backgroundColor: "#F2FAF5",
                border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 230,
                  height: 230,
                  borderRadius: 9999,
                  backgroundColor: "rgba(25,161,111,0.10)",
                  border: `4px dashed ${TRUETYM_COLORS.emerald}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div style={{ transform: `scale(${interpolate(geoMaya, [0, 1], [0.8, 1])})` }}>
                  <MayaAvatar
                    size={96}
                    status={geoMaya > 0.3 ? "green" : "neutral"}
                    badge={geoMaya > 0.4 ? "check" : "none"}
                  />
                </div>
              </div>
              {/* Outside avatar turning amber */}
              <div style={{ position: "absolute", right: 16, top: 28 }}>
                <FlatAvatar
                  size={66}
                  status={geoOutside ? "amber" : "neutral"}
                  badge={geoOutside ? "warn" : "none"}
                />
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#DCFCE7",
                color: TRUETYM_COLORS.forest,
                padding: "12px 26px",
                borderRadius: 9999,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 22,
              }}
            >
              Inside Site A · Valid ✓
            </div>
          </div>

          {/* Split 3: Break Timer starting & pausing */}
          <div
            style={{
              height: 560,
              borderRadius: 34,
              backgroundColor: TRUETYM_COLORS.forest,
              border: `4px solid ${TRUETYM_COLORS.lime}`,
              boxShadow: "0 24px 60px rgba(28, 78, 57, 0.25)",
              padding: 36,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 28, color: TRUETYM_COLORS.lime }}>
              3. Break Tracker
            </span>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 82, color: "#FFFFFF", letterSpacing: "-0.03em" }}>
                {breakMin}:00
              </div>
              <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 22, color: "rgba(255,255,255,0.75)", marginTop: 8 }}>
                {breakPaused ? "Break Paused · Back on shift" : "Lunch Break Running"}
              </div>
            </div>
            <div
              style={{
                backgroundColor: breakPaused ? TRUETYM_COLORS.lime : "rgba(255,255,255,0.14)",
                color: breakPaused ? TRUETYM_COLORS.forestDeep : "#FFFFFF",
                padding: "14px 30px",
                borderRadius: 9999,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 22,
              }}
            >
              {breakPaused ? "⏸ Logged · 15m" : "● Tracking Live"}
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: Team Board pull-back where Maya's tile flips grey -> green */}
      {frame >= 202 && (
        <div
          style={{
            position: "relative",
            zIndex: 14,
            width: 1260,
            backgroundColor: "#FFFFFF",
            borderRadius: 34,
            border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
            boxShadow: "0 26px 72px rgba(28, 78, 57, 0.14)",
            padding: "32px 38px",
            marginBottom: 70,
            transform: `scale(${interpolate(boardEnter, [0, 1], [0.88, 1])})`,
            opacity: interpolate(boardEnter, [0, 0.25], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 30, color: TRUETYM_COLORS.forest }}>
              Live Team Attendance Board
            </span>
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.emerald }}>
              ● Real-time sync
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
            {/* Maya's Hero Tile flipping grey -> green */}
            <div
              style={{
                borderRadius: 24,
                padding: "24px 26px",
                backgroundColor: mayaFlip ? "#DCFCE7" : "#F1F5F9",
                border: `4px solid ${mayaFlip ? TRUETYM_COLORS.emerald : "#CBD5E1"}`,
                boxShadow: mayaFlip ? "0 16px 36px rgba(25,161,111,0.22)" : "none",
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <MayaAvatar
                size={84}
                status={mayaFlip ? "green" : "grey"}
                mood={mayaFlip ? "happy" : "neutral"}
                badge={mayaFlip ? "check" : "none"}
              />
              <div>
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 25, color: TRUETYM_COLORS.forest }}>
                  Maya
                </div>
                <div
                  style={{
                    fontFamily: "Manrope",
                    fontWeight: 800,
                    fontSize: 19,
                    color: mayaFlip ? TRUETYM_COLORS.emerald : "#64748B",
                    marginTop: 4,
                  }}
                >
                  {mayaFlip ? "Present · 9:02 AM ✓" : "Waiting punch..."}
                </div>
              </div>
            </div>

            {/* Teammate tiles */}
            {[
              { name: "Aarav", time: "Present · 8:58 AM", shirt: "#19A16F" },
              { name: "Rohan", time: "Present · 9:00 AM", shirt: "#1C4E39" },
              { name: "Priya", time: "Present · 8:55 AM", shirt: "#22C58B" },
              { name: "Neha", time: "Present · 9:01 AM", shirt: "#19A16F" },
              { name: "Kabir", time: "Present · 8:59 AM", shirt: "#1C4E39" },
            ].map((tm) => (
              <div
                key={tm.name}
                style={{
                  borderRadius: 24,
                  padding: "24px 26px",
                  backgroundColor: TRUETYM_COLORS.mintBg,
                  border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <FlatAvatar size={80} shirtColor={tm.shirt} status="green" badge="check" />
                <div>
                  <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 24, color: TRUETYM_COLORS.forest }}>
                    {tm.name}
                  </div>
                  <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 18, color: TRUETYM_COLORS.mutedInk, marginTop: 4 }}>
                    {tm.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <SceneCaptionPill name="OE Scene 3 caption">
        Biometric &amp; geofenced punch-in · Break tracking · Live status
      </SceneCaptionPill>
    </div>
  );
};

export const OE3PunchIn = Interactive.create({
  Component: OE3PunchInInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
