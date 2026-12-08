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

const HISTORY_ROWS = [
  "Day 1 · Onboarding Complete",
  "Biometric & Geofence Punch-In",
  "Smart Shifts · Site A",
  "Leave & Holiday Auto-Synced",
  "Timesheets & 1.5× Overtime",
  "Monthly Payday · Payslips Paid",
];

const DOC_BADGES = [
  { label: "Offer letter", frame: 52 },
  { label: "Appointment letter", frame: 82 },
  { label: "Relieving letter", frame: 112 },
];

const OE8WholeRecordInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 0..42: Timeline compresses into Maya's single Employee Record card
  const recordEnter = spring({
    frame: frame - 10,
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  // 144..172: Offboarding node lights ✓
  const offboarded = frame >= 144;
  const offboardPop = spring({
    frame: frame - 144,
    fps,
    config: { damping: 13, stiffness: 185 },
  });

  // 174..258: Card multiplies into a wall of 50 -> 200+ identical cards!
  const wallProg = interpolate(frame, [174, 256], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const gridScale = interpolate(wallProg, [0, 1], [1, 0.21]);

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
      {/* Spine collapses smoothly into the single card */}
      {frame < 70 && (
        <TimelineSpine
          activeNode="record"
          opacity={interpolate(frame, [20, 65], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
        />
      )}

      {/* Scaling Matrix Wrapper: starts with Maya's hero record card centered, zooms out to wall of cards */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${gridScale})`,
          marginBottom: 55,
        }}
      >
        {/* Background Wall of Identical Employee Record Cards (reveals as camera zooms out) */}
        {wallProg > 0.02 && (
          <div
            style={{
              position: "absolute",
              width: 10200,
              height: 4100,
              display: "grid",
              gridTemplateColumns: "repeat(9, 1080px)",
              gap: 54,
              alignItems: "center",
              justifyContent: "center",
              opacity: interpolate(wallProg, [0.02, 0.35], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            {Array.from({ length: 45 }, (_, idx) => {
              const isCenter = idx === 22;
              if (isCenter) return <div key={idx} style={{ width: 1080, height: 670 }} />;
              return (
                <div
                  key={idx}
                  style={{
                    width: 1080,
                    height: 670,
                    borderRadius: 38,
                    backgroundColor: "#FFFFFF",
                    border: `5px solid ${TRUETYM_COLORS.emerald}`,
                    boxShadow: "0 22px 50px rgba(28, 78, 57, 0.10)",
                    padding: "36px 42px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                    <FlatAvatar
                      size={104}
                      shirtColor={idx % 2 === 0 ? "#19A16F" : "#1C4E39"}
                      status="green"
                      badge="check"
                    />
                    <div>
                      <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 36, color: TRUETYM_COLORS.forest }}>
                        Employee #{101 + idx}
                      </div>
                      <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 22, color: TRUETYM_COLORS.emerald }}>
                        Complete Lifecycle Record ✓
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    {HISTORY_ROWS.slice(0, 4).map((r) => (
                      <div
                        key={r}
                        style={{
                          padding: "18px 22px",
                          borderRadius: 18,
                          backgroundColor: TRUETYM_COLORS.mintBg,
                          border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
                          fontFamily: "Manrope",
                          fontWeight: 700,
                          fontSize: 22,
                          color: TRUETYM_COLORS.forest,
                        }}
                      >
                        ✓ {r}
                      </div>
                    ))}
                  </div>
                  <div
                    style={{
                      backgroundColor: TRUETYM_COLORS.forest,
                      color: TRUETYM_COLORS.lime,
                      padding: "16px 24px",
                      borderRadius: 20,
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 24,
                      textAlign: "center",
                    }}
                  >
                    Day 1 → Offer → Payday → Offboarding ✓
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Center Hero Card: Maya's Complete Employee Record */}
        <div
          style={{
            position: "relative",
            width: 1080,
            height: 670,
            borderRadius: 38,
            backgroundColor: "#FFFFFF",
            border: `5px solid ${TRUETYM_COLORS.emerald}`,
            boxShadow: "0 30px 90px rgba(28, 78, 57, 0.18)",
            padding: "36px 42px",
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: 32,
            zIndex: 10,
            transform: `scale(${interpolate(recordEnter, [0, 1], [0.78, 1])})`,
            opacity: interpolate(recordEnter, [0, 0.25], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          {/* Left column: Maya header + vertical history nodes */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 8 }}>
              <MayaAvatar size={96} status="green" badge="check" />
              <div>
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 34, color: TRUETYM_COLORS.forest }}>
                  Maya · Employee Record
                </div>
                <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 19, color: TRUETYM_COLORS.emerald }}>
                  ID #TT-042 · Complete Lifecycle
                </div>
              </div>
            </div>

            {HISTORY_ROWS.map((row, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "12px 18px",
                  borderRadius: 16,
                  backgroundColor: TRUETYM_COLORS.mintBg,
                  border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  fontSize: 20,
                  color: TRUETYM_COLORS.forest,
                }}
              >
                <span style={{ color: TRUETYM_COLORS.emerald, fontWeight: 800 }}>✓</span>
                <span>{row}</span>
              </div>
            ))}

            {/* Last node: Offboarding ✓ */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 20px",
                borderRadius: 18,
                backgroundColor: offboarded ? TRUETYM_COLORS.forest : TRUETYM_COLORS.mintSurface,
                border: `3px solid ${offboarded ? TRUETYM_COLORS.lime : TRUETYM_COLORS.mintBorder}`,
                color: offboarded ? TRUETYM_COLORS.lime : TRUETYM_COLORS.mutedInk,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 22,
                transform: `scale(${offboarded ? interpolate(offboardPop, [0, 0.5, 1], [1.06, 0.98, 1]) : 1})`,
              }}
            >
              <span>Final Settlement &amp; Offboarding</span>
              <span>{offboarded ? "✓" : "…"}</span>
            </div>
          </div>

          {/* Right column: 3 Official Letters sliding in & filing themselves */}
          <div
            style={{
              backgroundColor: TRUETYM_COLORS.mintBg,
              borderRadius: 28,
              border: `2.5px solid ${TRUETYM_COLORS.mintBorder}`,
              padding: "26px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 24, color: TRUETYM_COLORS.forest }}>
              Document Vault
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {DOC_BADGES.map((doc) => {
                const docSlide = spring({
                  frame: frame - doc.frame,
                  fps,
                  config: { damping: 14, stiffness: 155 },
                });
                return (
                  <div
                    key={doc.label}
                    style={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: 20,
                      border: `3px solid ${TRUETYM_COLORS.emerald}`,
                      padding: "20px 22px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      boxShadow: "0 12px 26px rgba(28, 78, 57, 0.10)",
                      transform: `translateX(${interpolate(docSlide, [0, 1], [160, 0])}px)`,
                      opacity: interpolate(docSlide, [0, 0.25], [0, 1], {
                        extrapolateRight: "clamp",
                      }),
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <span style={{ fontSize: 28 }}>📄</span>
                      <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.forest }}>
                        {doc.label}
                      </span>
                    </div>
                    <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.emerald }}>
                      ✓
                    </span>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                backgroundColor: "#DCFCE7",
                color: TRUETYM_COLORS.forest,
                padding: "14px 18px",
                borderRadius: 16,
                textAlign: "center",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 18,
              }}
            >
              Scales from 1 → 200+ employees
            </div>
          </div>
        </div>
      </div>

      <SceneCaptionPill name="OE Scene 8 caption">
        One employee record · Offer → Appointment → Relieving · Offboarding
      </SceneCaptionPill>
    </div>
  );
};

export const OE8WholeRecord = Interactive.create({
  Component: OE8WholeRecordInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
