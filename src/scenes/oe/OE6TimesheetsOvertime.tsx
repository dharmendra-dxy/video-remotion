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
import { MayaAvatar } from "../../components/MayaAvatar";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TimelineSpine } from "../../components/TimelineSpine";
import { TRUETYM_COLORS } from "../../theme";

const TIMESHEET_ROWS = [
  { day: "Mon", reg: "8.0h", brk: "30m", ot: "1.5h", frame: 52 },
  { day: "Tue", reg: "8.0h", brk: "30m", ot: "1.0h", frame: 76 },
  { day: "Wed", reg: "8.0h", brk: "30m", ot: "2.0h", frame: 100 },
  { day: "Thu", reg: "Leave (1d)", brk: "—", ot: "0.0h", frame: 124, isLeave: true },
  { day: "Fri", reg: "8.0h", brk: "30m", ot: "0.0h", frame: 148 },
];

const OE6TimesheetsOvertimeInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Hours total ticks up in corner (50..168)
  const totalHours = interpolate(frame, [50, 168], [0, 44.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Overtime policy rule-card drops onto conveyor (172..210)
  const policyDrop = spring({
    frame: frame - 172,
    fps,
    config: { damping: 14, stiffness: 155 },
  });
  const otHighlighted = frame >= 206;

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
      <TimelineSpine activeNode="timesheet" opacity={0.4} />

      {/* LEFT: Conveyor carrying green checkmarks, break bars & leave blocks into Timesheet */}
      <div
        style={{
          position: "absolute",
          left: 85,
          top: 250,
          width: 620,
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <MayaAvatar size={84} status="green" badge="check" />
          <div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 28, color: TRUETYM_COLORS.forest }}>
              Maya&apos;s Activity Stream
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 18, color: TRUETYM_COLORS.mutedInk }}>
              Punches + Breaks + Leave → Timesheet
            </div>
          </div>
        </div>

        {/* Conveyor track */}
        <div
          style={{
            position: "relative",
            width: 590,
            height: 112,
            borderRadius: 56,
            backgroundColor: TRUETYM_COLORS.mintSurface,
            border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
          }}
        >
          {[
            { label: "✓ Punch", bg: TRUETYM_COLORS.emerald, fg: "#FFFFFF", start: 0 },
            { label: "⏸ 30m", bg: TRUETYM_COLORS.forest, fg: TRUETYM_COLORS.lime, start: 22 },
            { label: "🌿 Leave", bg: "#DCFCE7", fg: TRUETYM_COLORS.forest, start: 44 },
            { label: "✓ Punch", bg: TRUETYM_COLORS.emerald, fg: "#FFFFFF", start: 66 },
          ].map((tok, i) => {
            const prog = interpolate(frame, [tok.start, tok.start + 75], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: interpolate(prog, [0, 1], [-120, 580]),
                  padding: "12px 22px",
                  borderRadius: 9999,
                  backgroundColor: tok.bg,
                  color: tok.fg,
                  border: `2px solid ${TRUETYM_COLORS.emerald}`,
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 18,
                  whiteSpace: "nowrap",
                  opacity: interpolate(prog, [0, 0.1, 0.85, 1], [0, 1, 1, 0]),
                }}
              >
                {tok.label}
              </div>
            );
          })}
        </div>

        {/* Overtime Policy Rule-Card dropping onto conveyor */}
        {frame >= 170 && (
          <div
            style={{
              width: 540,
              borderRadius: 26,
              backgroundColor: TRUETYM_COLORS.amberBg,
              border: `3px solid ${TRUETYM_COLORS.amberWarn}`,
              boxShadow: "0 18px 40px rgba(245, 158, 11, 0.22)",
              padding: "22px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              transform: `translateY(${interpolate(policyDrop, [0, 1], [-160, 0])}px) scale(${policyDrop})`,
              opacity: interpolate(policyDrop, [0, 0.25], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div>
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 23, color: "#92400E" }}>
                ⚡ Overtime Policy Rule
              </div>
              <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 18, color: "#B45309", marginTop: 4 }}>
                Hours &gt; 8h/day → Auto-calculate 1.5×
              </div>
            </div>
            <div
              style={{
                backgroundColor: TRUETYM_COLORS.amberWarn,
                color: "#FFFFFF",
                padding: "10px 18px",
                borderRadius: 14,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 22,
              }}
            >
              1.5×
            </div>
          </div>
        )}
      </div>

      {/* RIGHT: Tidy Timesheet Grid filling in real time */}
      <div
        style={{
          position: "absolute",
          right: 85,
          top: 135,
          width: 960,
          backgroundColor: "#FFFFFF",
          borderRadius: 34,
          border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
          boxShadow: "0 26px 70px rgba(28, 78, 57, 0.14)",
          padding: "32px 36px",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 30, color: TRUETYM_COLORS.forest }}>
              Weekly Timesheet · Maya
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 18, color: TRUETYM_COLORS.mutedInk }}>
              Auto-compiled from daily punches &amp; approved leave
            </div>
          </div>

          {/* Total Hours ticking up in corner */}
          <div
            style={{
              backgroundColor: TRUETYM_COLORS.forest,
              border: `3px solid ${TRUETYM_COLORS.lime}`,
              borderRadius: 22,
              padding: "12px 26px",
              textAlign: "right",
            }}
          >
            <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: "rgba(255,255,255,0.75)", textTransform: "uppercase" }}>
              Total Hours
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 38, color: TRUETYM_COLORS.lime }}>
              {totalHours.toFixed(1)}h
            </div>
          </div>
        </div>

        {/* Column headers */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.4fr 1fr 1.2fr",
            padding: "10px 18px",
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 18,
            color: TRUETYM_COLORS.mutedInk,
          }}
        >
          <span>Day</span>
          <span>Regular / Leave</span>
          <span>Breaks</span>
          <span style={{ textAlign: "right" }}>Overtime</span>
        </div>

        {/* Rows filling in real time */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {TIMESHEET_ROWS.map((row) => {
            const rowSpring = spring({
              frame: frame - row.frame,
              fps,
              config: { damping: 16, stiffness: 155 },
            });
            const hasOt = row.ot !== "0.0h";
            const amberActive = otHighlighted && hasOt;

            return (
              <div
                key={row.day}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1.4fr 1fr 1.2fr",
                  alignItems: "center",
                  padding: "18px 20px",
                  borderRadius: 18,
                  backgroundColor: row.isLeave
                    ? "#DCFCE7"
                    : amberActive
                      ? TRUETYM_COLORS.amberBg
                      : TRUETYM_COLORS.mintBg,
                  border: `2.5px solid ${
                    amberActive
                      ? TRUETYM_COLORS.amberWarn
                      : TRUETYM_COLORS.mintBorder
                  }`,
                  transform: `translateX(${interpolate(rowSpring, [0, 1], [-50, 0])}px)`,
                  opacity: interpolate(rowSpring, [0, 0.25], [0, 1], {
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.forest }}>
                  {row.day}
                </span>
                <span style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 20, color: TRUETYM_COLORS.ink }}>
                  {row.reg}
                </span>
                <span style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 20, color: TRUETYM_COLORS.mutedInk }}>
                  {row.brk}
                </span>
                <div style={{ textAlign: "right" }}>
                  <span
                    style={{
                      display: "inline-block",
                      padding: amberActive ? "6px 16px" : "4px 10px",
                      borderRadius: 9999,
                      backgroundColor: amberActive ? TRUETYM_COLORS.amberWarn : "transparent",
                      color: amberActive
                        ? "#FFFFFF"
                        : hasOt
                          ? TRUETYM_COLORS.emerald
                          : TRUETYM_COLORS.mutedInk,
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 20,
                    }}
                  >
                    {amberActive ? `${row.ot} · 1.5×` : row.ot}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <SceneCaptionPill name="OE Scene 6 caption">
        Timesheets, automatically · Overtime policies
      </SceneCaptionPill>
    </div>
  );
};

export const OE6TimesheetsOvertime = Interactive.create({
  Component: OE6TimesheetsOvertimeInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
