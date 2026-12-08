import React from "react";
import {
  Easing,
  Img,
  Interactive,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../font";
import { FlatAvatar } from "../components/FlatAvatar";
import { SceneCaptionPill } from "../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../theme";

const Scene3AttendanceInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..70): Phone slides in, thumb taps Punch In -> green checkmark ripple
  const phoneEnter = spring({
    frame: frame - 2,
    fps,
    config: { damping: 16, stiffness: 135 },
  });

  const thumbMove = spring({
    frame: frame - 16,
    fps,
    config: { damping: 15, stiffness: 155 },
  });

  // Tap happens around frame 34
  const tapBounce = interpolate(frame, [32, 37, 43], [1, 0.91, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const punchedIn = frame >= 36;
  const rippleProg = interpolate(frame, [36, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Phase 2 (66..176): Camera pulls back -> top-down map with dashed geofence circle
  const pullBack = interpolate(frame, [66, 98], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 1, 0.35, 1),
  });

  const geofenceScale = spring({
    frame: frame - 80,
    fps,
    config: { damping: 16, stiffness: 115 },
  });

  // 3 avatars inside turn green & check in
  const inside1 = spring({ frame: frame - 96, fps, config: { damping: 14, stiffness: 145 } });
  const inside2 = spring({ frame: frame - 108, fps, config: { damping: 14, stiffness: 145 } });
  const inside3 = spring({ frame: frame - 120, fps, config: { damping: 14, stiffness: 145 } });

  // 1 avatar outside moves toward geofence, turns amber, bounces back!
  const outsideEnter = spring({ frame: frame - 102, fps, config: { damping: 16, stiffness: 135 } });
  // Approaches boundary (frames 116..140), bounces back (140..168)
  const bounceX = interpolate(
    frame,
    [116, 140, 152, 168],
    [470, 315, 435, 415],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );
  const isOutsideAmber = frame >= 136;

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
      {/* Top-down vector map layer (fades & scales in during camera pull-back) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: pullBack,
          transform: `scale(${interpolate(pullBack, [0, 1], [1.35, 1])})`,
          backgroundColor: "#F2FAF5",
        }}
      >
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          {/* Clean minimalist green-white city blocks & roads */}
          <rect width="1920" height="1080" fill="#F2FAF5" />
          <g stroke="#DCEEE3" strokeWidth="18" fill="none">
            <path d="M -40 240 L 1960 320" />
            <path d="M -40 760 L 1960 660" />
            <path d="M 420 -40 L 340 1120" />
            <path d="M 1480 -40 L 1560 1120" />
          </g>
          <g fill="#E6F4EC">
            <rect x="480" y="60" width="380" height="150" rx="22" />
            <rect x="1020" y="80" width="390" height="170" rx="22" />
            <rect x="460" y="790" width="420" height="160" rx="22" />
            <rect x="1060" y="740" width="380" height="180" rx="22" />
          </g>
        </svg>

        {/* Dashed Geofence Circle around Site Pin */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "47%",
            width: 580,
            height: 580,
            marginLeft: -290,
            marginTop: -290,
            borderRadius: 9999,
            backgroundColor: "rgba(25, 161, 111, 0.08)",
            transform: `scale(${geofenceScale})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="580"
            height="580"
            viewBox="0 0 580 580"
            style={{
              position: "absolute",
              inset: 0,
              transform: `rotate(${frame * 0.35}deg)`,
            }}
          >
            <circle
              cx="290"
              cy="290"
              r="282"
              fill="none"
              stroke={TRUETYM_COLORS.emerald}
              strokeWidth="6"
              strokeDasharray="20 14"
              strokeLinecap="round"
            />
          </svg>

          {/* Site Pin at Center */}
          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: 86,
                height: 86,
                borderRadius: 9999,
                backgroundColor: TRUETYM_COLORS.forest,
                border: `4px solid ${TRUETYM_COLORS.lime}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 14px 32px rgba(28, 78, 57, 0.32)",
              }}
            >
              <Img
                src={staticFile("truetym-logo-small.png")}
                style={{ width: 52, height: 52, objectFit: "contain" }}
              />
            </div>
            <div
              style={{
                marginTop: 10,
                backgroundColor: "#FFFFFF",
                border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
                padding: "6px 18px",
                borderRadius: 9999,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 18,
                color: TRUETYM_COLORS.forest,
                boxShadow: "0 6px 16px rgba(28,78,57,0.12)",
              }}
            >
              HQ Geofence · 150m
            </div>
          </div>
        </div>

        {/* Three Inside Avatars turning green & checking in */}
        {[
          { x: -165, y: -140, prog: inside1, shirt: "#19A16F", hair: "#1C4E39" },
          { x: 155, y: -115, prog: inside2, shirt: "#1C4E39", hair: "#2D3748" },
          { x: -110, y: 135, prog: inside3, shirt: "#22C58B", hair: "#1C4E39" },
        ].map((av, idx) => {
          const checked = av.prog > 0.5;
          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: "50%",
                top: "47%",
                marginLeft: -48 + av.x,
                marginTop: -48 + av.y,
                transform: `scale(${av.prog})`,
                opacity: interpolate(av.prog, [0, 0.2], [0, 1], {
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <FlatAvatar
                size={96}
                shirtColor={av.shirt}
                hairColor={av.hair}
                status={checked ? "green" : "neutral"}
                badge={checked ? "check" : "none"}
              />
            </div>
          );
        })}

        {/* One Avatar OUTSIDE circle: approaches, turns amber, bounces back */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "47%",
            marginLeft: -48 + bounceX,
            marginTop: -12,
            transform: `scale(${outsideEnter})`,
            opacity: interpolate(outsideEnter, [0, 0.25], [0, 1], {
              extrapolateRight: "clamp",
            }),
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <FlatAvatar
            size={96}
            shirtColor="#64748B"
            hairColor="#334155"
            status={isOutsideAmber ? "amber" : "neutral"}
            badge={isOutsideAmber ? "warn" : "none"}
          />
          {isOutsideAmber && (
            <div
              style={{
                marginTop: 10,
                backgroundColor: TRUETYM_COLORS.amberBg,
                border: `2px solid ${TRUETYM_COLORS.amberWarn}`,
                color: "#92400E",
                padding: "6px 16px",
                borderRadius: 9999,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 18,
                whiteSpace: "nowrap",
                boxShadow: "0 8px 18px rgba(245, 158, 11, 0.2)",
              }}
            >
              Outside geofence
            </div>
          )}
        </div>
      </div>

      {/* Phase 1 Phone UI (slides in & shrinks cleanly out during camera pull-back) */}
      {pullBack < 0.95 && (
        <div
          style={{
            position: "relative",
            width: 390,
            height: 700,
            marginBottom: 60,
            borderRadius: 52,
            backgroundColor: "#FFFFFF",
            border: `10px solid ${TRUETYM_COLORS.forest}`,
            boxShadow: "0 30px 80px rgba(28, 78, 57, 0.22)",
            padding: "32px 28px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(pullBack, [0, 0.75], [1, 0], {
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(phoneEnter, [0, 1], [320, 0])}px) scale(${interpolate(pullBack, [0, 1], [1, 0.25])})`,
          }}
        >
          {/* Phone notch */}
          <div
            style={{
              width: 120,
              height: 18,
              borderRadius: 9999,
              backgroundColor: TRUETYM_COLORS.forest,
            }}
          />

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontFamily: "Manrope",
                fontSize: 22,
                fontWeight: 700,
                color: TRUETYM_COLORS.mutedInk,
              }}
            >
              09:00 AM · HQ Site
            </div>
            <div
              style={{
                fontFamily: "Manrope",
                fontSize: 32,
                fontWeight: 800,
                color: TRUETYM_COLORS.forest,
                marginTop: 6,
              }}
            >
              {punchedIn ? "Checked In" : "Ready to Punch"}
            </div>
          </div>

          {/* Big Punch In button + Checkmark ripple */}
          <div
            style={{
              position: "relative",
              width: 240,
              height: 240,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {punchedIn && (
              <>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 9999,
                    border: `6px solid ${TRUETYM_COLORS.emerald}`,
                    transform: `scale(${interpolate(rippleProg, [0, 1], [1, 1.85])})`,
                    opacity: interpolate(rippleProg, [0, 1], [0.85, 0]),
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 9999,
                    border: `4px solid ${TRUETYM_COLORS.lime}`,
                    transform: `scale(${interpolate(rippleProg, [0, 1], [1, 1.45])})`,
                    opacity: interpolate(rippleProg, [0, 1], [0.85, 0]),
                  }}
                />
              </>
            )}

            <div
              style={{
                width: 220,
                height: 220,
                borderRadius: 9999,
                backgroundColor: punchedIn
                  ? TRUETYM_COLORS.forest
                  : TRUETYM_COLORS.emerald,
                border: `8px solid ${punchedIn ? TRUETYM_COLORS.lime : "#A7F3D0"}`,
                boxShadow: "0 20px 44px rgba(25, 161, 111, 0.35)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${tapBounce})`,
              }}
            >
              {punchedIn ? (
                <svg width="92" height="92" viewBox="0 0 64 64">
                  <path
                    d="M 14 33 L 27 46 L 51 19"
                    fill="none"
                    stroke={TRUETYM_COLORS.lime}
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <>
                  <span
                    style={{
                      fontFamily: "Manrope",
                      fontSize: 30,
                      fontWeight: 800,
                      color: "#FFFFFF",
                    }}
                  >
                    PUNCH IN
                  </span>
                  <span
                    style={{
                      fontFamily: "Manrope",
                      fontSize: 16,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.85)",
                      marginTop: 4,
                    }}
                  >
                    Tap to verify
                  </span>
                </>
              )}
            </div>
          </div>

          <div
            style={{
              width: "100%",
              padding: "14px 18px",
              borderRadius: 16,
              backgroundColor: TRUETYM_COLORS.mintBg,
              border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
              fontFamily: "Manrope",
              fontSize: 18,
              fontWeight: 700,
              color: TRUETYM_COLORS.forest,
              textAlign: "center",
            }}
          >
            {punchedIn ? "✓ Verified inside GPS zone" : "● GPS location locked"}
          </div>

          {/* Flat-illustration thumb gliding in to tap */}
          <svg
            width="150"
            height="170"
            viewBox="0 0 150 170"
            style={{
              position: "absolute",
              right: -32,
              bottom: 95,
              pointerEvents: "none",
              opacity: interpolate(frame, [20, 28, 62, 74], [0, 1, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `translate(${interpolate(thumbMove, [0, 1], [110, -78])}px, ${interpolate(thumbMove, [0, 1], [95, -52])}px) scale(${tapBounce})`,
            }}
          >
            <path
              d="M 48 24 C 34 24, 24 36, 26 52 L 42 150 L 128 150 L 116 62 C 110 42, 86 24, 48 24 Z"
              fill="#F5C6A5"
              stroke={TRUETYM_COLORS.forest}
              strokeWidth="4"
            />
            <ellipse cx="44" cy="42" rx="12" ry="14" fill="#FCE7D6" />
          </svg>
        </div>
      )}

      {/* On-screen text */}
      <SceneCaptionPill name="Scene 3 caption">
        Geofenced attendance · Biometric &amp; mobile punch-in
      </SceneCaptionPill>
    </div>
  );
};

export const Scene3Attendance = Interactive.create({
  Component: Scene3AttendanceInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
