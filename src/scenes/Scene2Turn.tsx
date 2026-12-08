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
import { SceneCaptionPill } from "../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../theme";

const Scene2TurnInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..36): 4 chaos icons magnetically collapse into the center mark
  const collapseProgress = interpolate(frame, [0, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.55, 0, 0.2, 1),
  });

  // Phase 2 (28..64): Center mark pops, pulses emerald ring, and expands into dashboard frame
  const markPop = spring({
    frame: frame - 24,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const expandProgress = spring({
    frame: frame - 44,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const ringProgress = interpolate(frame, [30, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const clutterItems = [
    { label: "Paper", startX: -540, startY: -260, color: "#64748B", rot: -16 },
    { label: "Chat 99+", startX: 540, startY: -240, color: "#16A34A", rot: 14 },
    { label: "Board", startX: -480, startY: 260, color: "#475569", rot: -10 },
    { label: "Sheet ERR", startX: 520, startY: 240, color: "#EF4444", rot: 18 },
  ];

  // Dashboard cards stagger in after frame 54
  const card1 = spring({ frame: frame - 56, fps, config: { damping: 16, stiffness: 140 } });
  const card2 = spring({ frame: frame - 64, fps, config: { damping: 16, stiffness: 140 } });
  const card3 = spring({ frame: frame - 72, fps, config: { damping: 16, stiffness: 140 } });
  const card4 = spring({ frame: frame - 80, fps, config: { damping: 16, stiffness: 140 } });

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
      {/* Clean soft green aura */}
      <div
        style={{
          position: "absolute",
          width: 1500,
          height: 1500,
          borderRadius: 9999,
          background:
            "radial-gradient(circle, rgba(25,161,111,0.12) 0%, rgba(141,227,43,0.06) 40%, rgba(255,255,255,0) 70%)",
          opacity: interpolate(frame, [20, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      {/* Collapsing clutter pieces (0..36f) */}
      {collapseProgress < 0.99 &&
        clutterItems.map((item, idx) => {
          const x = interpolate(collapseProgress, [0, 1], [item.startX, 0]);
          const y = interpolate(collapseProgress, [0, 1], [item.startY, 0]);
          const sc = interpolate(collapseProgress, [0, 0.85, 1], [1.1, 0.55, 0]);
          const op = interpolate(collapseProgress, [0.75, 1], [1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                width: 190,
                height: 120,
                borderRadius: 20,
                backgroundColor: "#FFFFFF",
                border: `4px solid ${item.color}`,
                boxShadow: "0 18px 40px rgba(16,40,30,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 28,
                color: item.color,
                transform: `translate(${x}px, ${y}px) rotate(${item.rot * (1 - collapseProgress)}deg) scale(${sc})`,
                opacity: op,
              }}
            >
              {item.label}
            </div>
          );
        })}

      {/* Expanding pulse ring from logo center */}
      <div
        style={{
          position: "absolute",
          width: 240,
          height: 240,
          borderRadius: 9999,
          border: `6px solid ${TRUETYM_COLORS.emerald}`,
          transform: `scale(${interpolate(ringProgress, [0, 1], [0.4, 5.2])})`,
          opacity: interpolate(ringProgress, [0, 0.3, 1], [0, 0.7, 0]),
        }}
      />

      {/* Center Logo Mark (before dashboard expands) */}
      {expandProgress < 0.85 && (
        <div
          style={{
            position: "absolute",
            width: 190,
            height: 190,
            borderRadius: 48,
            backgroundColor: TRUETYM_COLORS.forest,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 24px 60px rgba(28, 78, 57, 0.30)",
            transform: `scale(${interpolate(markPop, [0, 1], [0.2, 1.1]) * interpolate(expandProgress, [0, 0.85], [1, 0.5])})`,
            opacity: interpolate(expandProgress, [0.4, 0.85], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <Img
            src={staticFile("truetym-logo-small.png")}
            style={{ width: 112, height: 114, objectFit: "contain" }}
          />
        </div>
      )}

      {/* Clean Expanded Abstract Dashboard Frame */}
      <div
        style={{
          position: "relative",
          width: 1380,
          height: 720,
          marginBottom: 70,
          borderRadius: 34,
          backgroundColor: "#FFFFFF",
          border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
          boxShadow: "0 30px 90px rgba(28, 78, 57, 0.14)",
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "300px 1fr",
          opacity: interpolate(expandProgress, [0.05, 0.35], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `scale(${interpolate(expandProgress, [0, 1], [0.18, 1])})`,
        }}
      >
        {/* Left Sidebar in TrueTym Deep Forest Green with official Logo */}
        <div
          style={{
            backgroundColor: TRUETYM_COLORS.forest,
            padding: "34px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <Img
            src={staticFile("truetym-logo.png")}
            style={{ width: 210, height: 44, objectFit: "contain", marginBottom: 18 }}
          />
          {[
            { name: "Attendance", active: true },
            { name: "Shifts & Rosters", active: false },
            { name: "Leave & Holidays", active: false },
            { name: "Payroll", active: false },
            { name: "Insights", active: false },
          ].map((nav, idx) => (
            <div
              key={idx}
              style={{
                padding: "16px 20px",
                borderRadius: 16,
                backgroundColor: nav.active
                  ? "rgba(141, 227, 43, 0.20)"
                  : "rgba(255, 255, 255, 0.06)",
                border: nav.active
                  ? "2px solid rgba(141, 227, 43, 0.65)"
                  : "2px solid transparent",
                color: nav.active ? TRUETYM_COLORS.lime : "rgba(255,255,255,0.78)",
                fontFamily: "Manrope",
                fontSize: 22,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 9999,
                  backgroundColor: nav.active
                    ? TRUETYM_COLORS.lime
                    : "rgba(255,255,255,0.35)",
                }}
              />
              {nav.name}
            </div>
          ))}
        </div>

        {/* Abstract Dashboard Canvas (clean green & white cards) */}
        <div
          style={{
            backgroundColor: TRUETYM_COLORS.mintBg,
            padding: 36,
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          {/* Top header bar */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "Manrope",
                  fontSize: 30,
                  fontWeight: 800,
                  color: TRUETYM_COLORS.forest,
                }}
              >
                Workforce Command Center
              </div>
              <div
                style={{
                  fontFamily: "Manrope",
                  fontSize: 19,
                  fontWeight: 600,
                  color: TRUETYM_COLORS.mutedInk,
                }}
              >
                All teams · Live synced
              </div>
            </div>
            <div
              style={{
                backgroundColor: TRUETYM_COLORS.emerald,
                color: "#FFFFFF",
                padding: "12px 24px",
                borderRadius: 9999,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 20,
              }}
            >
              ● 100% Synced
            </div>
          </div>

          {/* 4 clean abstract bento cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gridTemplateRows: "1fr 1fr",
              gap: 22,
              flex: 1,
            }}
          >
            {[
              { title: "Geofenced Attendance", metric: "142 / 150", sub: "Punched in", prog: card1, accent: TRUETYM_COLORS.emerald },
              { title: "Smart Shifts", metric: "7 Days", sub: "Roster filled", prog: card2, accent: TRUETYM_COLORS.forest },
              { title: "Leave Inbox", metric: "3 Approved", sub: "Zero pending", prog: card3, accent: TRUETYM_COLORS.emerald },
              { title: "Auto Payroll", metric: "₹ 14.8L", sub: "Ready to run", prog: card4, accent: TRUETYM_COLORS.lime },
            ].map((c, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: 24,
                  border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
                  padding: "26px 28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: "0 12px 30px rgba(28, 78, 57, 0.06)",
                  transform: `translateY(${interpolate(c.prog, [0, 1], [32, 0])}px) scale(${interpolate(c.prog, [0, 1], [0.92, 1])})`,
                  opacity: interpolate(c.prog, [0, 0.4], [0, 1], {
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: "Manrope",
                      fontSize: 22,
                      fontWeight: 700,
                      color: TRUETYM_COLORS.mutedInk,
                    }}
                  >
                    {c.title}
                  </span>
                  <div
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 9999,
                      backgroundColor: c.accent,
                    }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: "Manrope",
                    fontSize: 48,
                    fontWeight: 800,
                    color: TRUETYM_COLORS.forest,
                    letterSpacing: "-0.03em",
                  }}
                >
                  {c.metric}
                </div>
                <div
                  style={{
                    height: 12,
                    borderRadius: 9999,
                    backgroundColor: TRUETYM_COLORS.mintSurface,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "76%",
                      height: "100%",
                      borderRadius: 9999,
                      backgroundColor: c.accent === TRUETYM_COLORS.lime ? TRUETYM_COLORS.emerald : c.accent,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* On-screen text: truetym logo + One platform. Every hour. */}
      <SceneCaptionPill name="Scene 2 caption">
        <span style={{ display: "inline-flex", alignItems: "center", gap: 16 }}>
          <Img
            src={staticFile("truetym-logo-small.png")}
            style={{ width: 38, height: 38, objectFit: "contain" }}
          />
          <span>One platform. Every hour.</span>
        </span>
      </SceneCaptionPill>
    </div>
  );
};

export const Scene2Turn = Interactive.create({
  Component: Scene2TurnInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
