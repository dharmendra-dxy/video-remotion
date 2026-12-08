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
import "../../font";
import { MayaAvatar } from "../../components/MayaAvatar";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TimelineSpine } from "../../components/TimelineSpine";
import { TRUETYM_COLORS } from "../../theme";

const VACUUM_BUBBLES = [
  { text: "Start?", x: -420, y: -220 },
  { text: "Attendance?", x: 420, y: -200 },
  { text: "Leave?", x: -380, y: 210 },
  { text: "Hours?", x: 400, y: 200 },
  { text: "Pay?", x: 0, y: -300 },
  { text: "?", x: -240, y: -90 },
  { text: "?", x: 240, y: 90 },
];

const ONBOARD_CHIPS = [
  { label: "Profile", sub: "Personal & bank details", frame: 105, icon: "👤" },
  { label: "Documents", sub: "ID, tax & offer signed", frame: 138, icon: "📄" },
  { label: "Shift", sub: "9:00–18:00 · Site A", frame: 170, icon: "🕒" },
  { label: "Leave policy", sub: "Casual · Sick · Earned", frame: 204, icon: "🌿" },
];

const OE2DayOneInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 0..32: Question bubbles vacuum into TrueTym mark
  const vacuumProg = interpolate(frame, [0, 32], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.55, 0, 0.25, 1),
  });

  // 28..56: Mark transforms into persistent Timeline Spine
  const spineFade = interpolate(frame, [28, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const markScale = interpolate(frame, [20, 36, 52], [1.3, 1.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Invite envelope flies from spine to Maya (54..96)
  const inviteProg = spring({
    frame: frame - 54,
    fps,
    config: { damping: 14, stiffness: 125 },
  });
  const inviteArrived = frame >= 92;

  const mayaSpring = spring({
    frame: frame - 38,
    fps,
    config: { damping: 16, stiffness: 135 },
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Subtle mint radial halo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 45%, #F2FBF7 0%, #FFFFFF 70%)",
        }}
      />

      {/* Vacuuming question bubbles (0..36f) */}
      {vacuumProg < 0.99 &&
        VACUUM_BUBBLES.map((b, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              padding: "14px 26px",
              borderRadius: 9999,
              backgroundColor: TRUETYM_COLORS.mintSurface,
              border: `3px solid ${TRUETYM_COLORS.emerald}`,
              color: TRUETYM_COLORS.forest,
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 26,
              transform: `translate(-50%, -50%) translate(${b.x * (1 - vacuumProg)}px, ${b.y * (1 - vacuumProg)}px) scale(${1 - vacuumProg * 0.9})`,
              opacity: 1 - vacuumProg,
            }}
          >
            {b.text}
          </div>
        ))}

      {/* Center mark before spine expands */}
      {frame < 56 && (
        <div
          style={{
            position: "absolute",
            width: 120,
            height: 120,
            borderRadius: 9999,
            backgroundColor: TRUETYM_COLORS.forest,
            border: `4px solid ${TRUETYM_COLORS.lime}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 20px 50px rgba(28,78,57,0.3)",
            transform: `scale(${markScale})`,
            opacity: interpolate(frame, [40, 56], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <Img
            src={staticFile("truetym-logo-small.png")}
            style={{ width: 68, height: 68, objectFit: "contain" }}
          />
        </div>
      )}

      {/* Persistent Vertical Timeline Spine */}
      <TimelineSpine activeNode="day1" opacity={spineFade} />

      {/* LEFT SIDE OF SPINE: Maya + Invite Envelope */}
      <div
        style={{
          position: "absolute",
          left: 160,
          width: 620,
          top: 150,
          bottom: 180,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          opacity: interpolate(mayaSpring, [0, 0.3], [0, 1], {
            extrapolateRight: "clamp",
          }),
          transform: `scale(${interpolate(mayaSpring, [0, 1], [0.85, 1])})`,
        }}
      >
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 34,
            border: `3px solid ${
              inviteArrived
                ? TRUETYM_COLORS.emerald
                : TRUETYM_COLORS.mintBorder
            }`,
            boxShadow: "0 24px 64px rgba(28, 78, 57, 0.12)",
            padding: "44px 52px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          <MayaAvatar
            size={180}
            status={inviteArrived ? "green" : "neutral"}
            mood="happy"
            badge={inviteArrived ? "check" : "none"}
            showNameTag
          />

          <div
            style={{
              backgroundColor: inviteArrived
                ? "#DCFCE7"
                : TRUETYM_COLORS.mintBg,
              color: TRUETYM_COLORS.forest,
              border: `2px solid ${
                inviteArrived
                  ? TRUETYM_COLORS.emerald
                  : TRUETYM_COLORS.mintBorder
              }`,
              padding: "12px 26px",
              borderRadius: 9999,
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 24,
            }}
          >
            {inviteArrived ? "✓ Invite Accepted · Day 1" : "Sending Invite..."}
          </div>
        </div>
      </div>

      {/* Invite Envelope flying from center spine toward Maya */}
      {frame >= 54 && frame < 108 && (
        <div
          style={{
            position: "absolute",
            left: interpolate(inviteProg, [0, 1], [930, 445]),
            top: interpolate(inviteProg, [0, 0.5, 1], [230, 175, 290]),
            width: 96,
            height: 68,
            borderRadius: 16,
            backgroundColor: TRUETYM_COLORS.forest,
            border: `3px solid ${TRUETYM_COLORS.lime}`,
            boxShadow: "0 14px 32px rgba(28, 78, 57, 0.28)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 20,
            opacity: interpolate(frame, [90, 108], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <svg width="48" height="36" viewBox="0 0 48 36">
            <rect
              x="2"
              y="2"
              width="44"
              height="32"
              rx="6"
              fill="none"
              stroke={TRUETYM_COLORS.lime}
              strokeWidth="3"
            />
            <path
              d="M 4 6 L 24 21 L 44 6"
              fill="none"
              stroke={TRUETYM_COLORS.lime}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}

      {/* RIGHT SIDE OF SPINE: 4 Chips snap onto Day 1 node in sequence */}
      <div
        style={{
          position: "absolute",
          right: 140,
          width: 610,
          top: 150,
          bottom: 180,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 20,
        }}
      >
        {ONBOARD_CHIPS.map((chip) => {
          const snap = spring({
            frame: frame - chip.frame,
            fps,
            config: { damping: 14, stiffness: 165 },
          });
          return (
            <div
              key={chip.label}
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: 24,
                border: `3px solid ${TRUETYM_COLORS.emerald}`,
                boxShadow: "0 16px 38px rgba(28, 78, 57, 0.11)",
                padding: "20px 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `translateX(${interpolate(snap, [0, 1], [-85, 0])}px) scale(${interpolate(snap, [0, 1], [0.85, 1])})`,
                opacity: interpolate(snap, [0, 0.25], [0, 1], {
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 16,
                    backgroundColor: TRUETYM_COLORS.mintSurface,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 28,
                  }}
                >
                  {chip.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 27,
                      color: TRUETYM_COLORS.forest,
                    }}
                  >
                    {chip.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 600,
                      fontSize: 18,
                      color: TRUETYM_COLORS.mutedInk,
                    }}
                  >
                    {chip.sub}
                  </div>
                </div>
              </div>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 9999,
                  backgroundColor: TRUETYM_COLORS.emerald,
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 22,
                }}
              >
                ✓
              </div>
            </div>
          );
        })}
      </div>

      {/* On-screen text */}
      <SceneCaptionPill name="OE Scene 2 caption">
        Onboarding → One flow, not four systems
      </SceneCaptionPill>
    </div>
  );
};

export const OE2DayOne = Interactive.create({
  Component: OE2DayOneInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
