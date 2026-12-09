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
import { Act2Stepper } from "../../components/Act2Stepper";
import { DayMinuteCounter } from "../../components/DayMinuteCounter";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../../theme";

const FD10RunPayrollInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const minuteVal = frame >= 145 ? "00:23" : frame >= 70 ? "00:18" : "00:14";

  // Run payroll button presses down at 32..48 (loudest moment in the film!)
  const btnPress = interpolate(frame, [32, 40, 50], [1, 0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pressed = frame >= 40;
  const sweepProg = interpolate(frame, [46, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // 4 summary tiles count up: PF, ESI, TDS, PT
  const countProg = interpolate(frame, [72, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Total gross pay locks in with a thunk
  const grossLock = spring({ frame: frame - 168, fps, config: { damping: 11, stiffness: 185 } });

  // 1-beat intercut (195..232): Act 1 #REF! spreadsheet greyed out & shrinking away
  const isCallback = frame >= 195 && frame <= 232;
  const callbackShrink = interpolate(frame, [195, 232], [1, 0.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const statTiles = [
    { label: "Total PF", target: 360000, frame: 70 },
    { label: "Total ESI", target: 68000, frame: 85 },
    { label: "Total TDS", target: 840000, frame: 100 },
    { label: "Total PT", target: 40000, frame: 115 },
  ];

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
      <Act2Stepper activeStep={3} />
      <DayMinuteCounter mode="minute" minuteLabel={minuteVal} />

      {/* Main Content */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 150,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Top Row: Run Payroll Button + 200-Row Sweep Bar */}
        <div
          style={{
            backgroundColor: TRUETYM_COLORS.mintBg,
            border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
            borderRadius: 28,
            padding: "26px 34px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 36,
          }}
        >
          <div
            style={{
              backgroundColor: pressed ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.forest,
              color: pressed ? "#FFFFFF" : TRUETYM_COLORS.lime,
              border: `4px solid ${TRUETYM_COLORS.lime}`,
              borderRadius: 9999,
              padding: "20px 46px",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 30,
              whiteSpace: "nowrap",
              boxShadow: "0 18px 44px rgba(28, 78, 57, 0.25)",
              transform: `scale(${btnPress})`,
            }}
          >
            {pressed ? "Calculated 200 / 200 ✓" : "Run payroll"}
          </div>

          {/* 200-Row Sweep Progress Visualizer */}
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.forest }}>
                Statutory Engine · 200 Employees Simultaneously
              </span>
              <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.emerald }}>
                {Math.round(sweepProg * 200)} / 200 rows
              </span>
            </div>
            <div
              style={{
                height: 26,
                borderRadius: 9999,
                backgroundColor: "#FFFFFF",
                border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
                overflow: "hidden",
                padding: 3,
              }}
            >
              <div
                style={{
                  width: `${sweepProg * 100}%`,
                  height: "100%",
                  borderRadius: 9999,
                  background: `linear-gradient(90deg, ${TRUETYM_COLORS.emerald} 0%, ${TRUETYM_COLORS.lime} 100%)`,
                }}
              />
            </div>
          </div>
        </div>

        {/* 4 Statutory Summary Tiles: PF, ESI, TDS, PT */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
          {statTiles.map((st) => {
            const p = spring({ frame: frame - st.frame, fps, config: { damping: 14, stiffness: 155 } });
            const val = Math.round(st.target * countProg).toLocaleString("en-IN");
            return (
              <div
                key={st.label}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
                  borderRadius: 26,
                  padding: "26px 28px",
                  boxShadow: "0 18px 44px rgba(28, 78, 57, 0.09)",
                  transform: `scale(${interpolate(p, [0, 1], [0.88, 1])})`,
                  opacity: interpolate(p, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
                }}
              >
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.mutedInk }}>
                  {st.label}
                </div>
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 44, color: TRUETYM_COLORS.forest, marginTop: 10 }}>
                  ₹ {val}
                </div>
                <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 16, color: TRUETYM_COLORS.emerald, marginTop: 8 }}>
                  ✓ Auto-computed
                </div>
              </div>
            );
          })}
        </div>

        {/* Total Gross Pay Lock */}
        {frame >= 125 && (
          <div
            style={{
              alignSelf: "center",
              backgroundColor: TRUETYM_COLORS.forest,
              border: `4px solid ${TRUETYM_COLORS.lime}`,
              borderRadius: 28,
              padding: "22px 52px",
              boxShadow: "0 24px 64px rgba(28, 78, 57, 0.28)",
              display: "flex",
              alignItems: "center",
              gap: 30,
              transform: `scale(${frame >= 168 ? interpolate(grossLock, [0, 0.5, 1], [1.12, 0.97, 1]) : 1})`,
            }}
          >
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 24, color: "rgba(255,255,255,0.85)" }}>
              TOTAL GROSS PAY
            </span>
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 54, color: TRUETYM_COLORS.lime }}>
              ₹ {Math.round(14280000 * countProg).toLocaleString("en-IN")}
            </span>
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 34, color: TRUETYM_COLORS.lime }}>✓</span>
          </div>
        )}
      </div>

      {/* 1-Beat Callback Intercut: Act 1 #REF! spreadsheet greyed out & shrinking away */}
      {isCallback && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(255, 255, 255, 0.82)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 60,
          }}
        >
          <div
            style={{
              width: 720,
              backgroundColor: "#E5E7EB",
              border: "4px solid #9CA3AF",
              borderRadius: 22,
              padding: 34,
              textAlign: "center",
              filter: "grayscale(1)",
              transform: `scale(${callbackShrink})`,
              opacity: callbackShrink,
            }}
          >
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 34, color: "#4B5563" }}>
              Manual_Sheet.xlsx — #REF!
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 22, color: "#6B7280", marginTop: 10 }}>
              Replaced forever.
            </div>
          </div>
        </div>
      )}

      <SceneCaptionPill name="FD Scene 10 caption">
        Step 3 — Run payroll · PF · ESI · TDS · PT — automatic
      </SceneCaptionPill>
    </div>
  );
};

export const FD10RunPayroll = Interactive.create({
  Component: FD10RunPayrollInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
