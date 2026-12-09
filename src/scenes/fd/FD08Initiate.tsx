import React from "react";
import {
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../../font";
import { Act2Stepper } from "../../components/Act2Stepper";
import { DayMinuteCounter } from "../../components/DayMinuteCounter";
import { PriyaCharacter } from "../../components/PriyaAvatar";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../../theme";

const STREAMS = [
  { label: "Punch-ins", badge: "✓ 200 Synced", color: TRUETYM_COLORS.emerald, bg: "#DCFCE7", frame: 28 },
  { label: "Approved Leave", badge: "🌿 14 Blocks", color: "#15803D", bg: "#BBF7D0", frame: 72 },
  { label: "Loss of Pay", badge: "LOP · 3 Auto", color: TRUETYM_COLORS.forest, bg: "#D1FAE5", frame: 116 },
  { label: "Overtime", badge: "⚡ 48.5h Bars", color: "#B45309", bg: TRUETYM_COLORS.amberBg, frame: 160 },
];

const FD08InitiateInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const minuteVal = frame >= 145 ? "00:02" : frame >= 70 ? "00:01" : "00:00";

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <Act2Stepper activeStep={1} />
      <DayMinuteCounter mode="minute" minuteLabel={minuteVal} />

      {/* LEFT: Priya calmly watching with empty hands */}
      <div
        style={{
          position: "absolute",
          left: 85,
          top: 230,
          width: 410,
          backgroundColor: TRUETYM_COLORS.mintBg,
          border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
          borderRadius: 34,
          padding: "28px 24px 12px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <PriyaCharacter act={2} mood="relieved" scale={0.78} />
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `2px solid ${TRUETYM_COLORS.emerald}`,
            borderRadius: 9999,
            padding: "8px 20px",
            marginBottom: 18,
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 18,
            color: TRUETYM_COLORS.forest,
          }}
        >
          Hands-free · Live Sync
        </div>
      </div>

      {/* CENTER-RIGHT: 4 Self-flowing Streams + Auto-filled Table */}
      <div
        style={{
          position: "absolute",
          right: 76,
          top: 155,
          width: 1280,
          display: "flex",
          flexDirection: "column",
          gap: 22,
        }}
      >
        {/* 4 Stream Pills */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
          {STREAMS.map((st) => {
            const p = spring({ frame: frame - st.frame, fps, config: { damping: 14, stiffness: 150 } });
            return (
              <div
                key={st.label}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${st.color}`,
                  borderRadius: 22,
                  padding: "18px 20px",
                  boxShadow: "0 14px 32px rgba(28, 78, 57, 0.08)",
                  transform: `translateY(${interpolate(p, [0, 1], [-45, 0])}px) scale(${interpolate(p, [0, 1], [0.88, 1])})`,
                  opacity: interpolate(p, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
                }}
              >
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.forest }}>
                  {st.label}
                </div>
                <div
                  style={{
                    marginTop: 8,
                    display: "inline-block",
                    backgroundColor: st.bg,
                    color: st.color,
                    padding: "5px 14px",
                    borderRadius: 9999,
                    fontFamily: "Manrope",
                    fontWeight: 800,
                    fontSize: 16,
                  }}
                >
                  {st.badge}
                </div>
              </div>
            );
          })}
        </div>

        {/* Auto-Populated Payroll Initiation Table */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
            borderRadius: 28,
            boxShadow: "0 22px 60px rgba(28, 78, 57, 0.10)",
            padding: "24px 30px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 1fr 1fr 0.9fr 1fr",
              padding: "10px 14px",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 18,
              color: TRUETYM_COLORS.mutedInk,
            }}
          >
            <span>Employee</span>
            <span>Punch-ins</span>
            <span>Leave</span>
            <span>LOP</span>
            <span style={{ textAlign: "right" }}>Overtime</span>
          </div>

          {[
            { emp: "Aarav Mehta", punch: "✓ 22/22d", leave: "—", lop: "0d", ot: "3.5h" },
            { emp: "Maya Rao", punch: "✓ 20/22d", leave: "🌿 2d", lop: "0d", ot: "4.5h" },
            { emp: "Rohan Verma", punch: "✓ 21/22d", leave: "—", lop: "1d LOP", ot: "2.0h" },
            { emp: "Priya Nair", punch: "✓ 22/22d", leave: "🌿 1d", lop: "0d", ot: "— " },
          ].map((row, idx) => {
            const rEnter = spring({
              frame: frame - (54 + idx * 30),
              fps,
              config: { damping: 16, stiffness: 155 },
            });
            return (
              <div
                key={row.emp}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.4fr 1fr 1fr 0.9fr 1fr",
                  alignItems: "center",
                  padding: "16px 18px",
                  marginTop: 10,
                  borderRadius: 16,
                  backgroundColor: TRUETYM_COLORS.mintBg,
                  border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  fontSize: 20,
                  color: TRUETYM_COLORS.forest,
                  transform: `translateX(${interpolate(rEnter, [0, 1], [-40, 0])}px)`,
                  opacity: interpolate(rEnter, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
                }}
              >
                <span style={{ fontWeight: 800 }}>{row.emp}</span>
                <span style={{ color: TRUETYM_COLORS.emerald }}>{row.punch}</span>
                <span>{row.leave}</span>
                <span style={{ color: row.lop !== "0d" ? TRUETYM_COLORS.forest : TRUETYM_COLORS.mutedInk }}>
                  {row.lop}
                </span>
                <span style={{ textAlign: "right", color: row.ot.includes("h") ? "#B45309" : TRUETYM_COLORS.mutedInk }}>
                  {row.ot}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <SceneCaptionPill name="FD Scene 8 caption">
        Step 1 — Initiate payroll · Nothing to import. Nothing to chase.
      </SceneCaptionPill>
    </div>
  );
};

export const FD08Initiate = Interactive.create({
  Component: FD08InitiateInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
