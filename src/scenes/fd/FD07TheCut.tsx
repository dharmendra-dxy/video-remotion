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
import { DayMinuteCounter } from "../../components/DayMinuteCounter";
import { PriyaDeskStage } from "../../components/PriyaDeskStage";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../../theme";

const COLLAPSE_ITEMS = [
  { label: "Paper Register", rX: 460, rY: 230, angle0: 0 },
  { label: "200-Row Sheet", rX: 490, rY: 245, angle0: Math.PI * 0.4 },
  { label: "Crooked Payslip", rX: 450, rY: 220, angle0: Math.PI * 0.8 },
  { label: "#REF! Error", rX: 480, rY: 240, angle0: Math.PI * 1.2 },
  { label: "4 Leave Trays", rX: 470, rY: 235, angle0: Math.PI * 1.6 },
];

const FD07TheCutInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Quarter-beat hold (0..5), then orbiting clutter collapses inward (5..28)
  const collapse = interpolate(frame, [5, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.55, 0, 0.25, 1),
  });

  // Flood of daylight & TrueTym card on desk
  const daylight = interpolate(frame, [6, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardPop = spring({
    frame: frame - 28,
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: daylight > 0.35 ? TRUETYM_COLORS.mintBg : "#FFFFFF",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Counter resets from DAY 5 -> 00:00 */}
      <DayMinuteCounter mode="minute" minuteLabel="00:00" />

      {/* Same Priya, same chair, same exact desk framing */}
      <PriyaDeskStage act={2} mood="happy">
        {/* Single clean card in front of Priya on clear desk */}
        {frame >= 34 && (
          <div
            style={{
              position: "absolute",
              left: 440,
              top: 332,
              width: 320,
              backgroundColor: "#FFFFFF",
              border: `3.5px solid ${TRUETYM_COLORS.emerald}`,
              borderRadius: 24,
              padding: "20px 26px",
              boxShadow: "0 20px 50px rgba(28, 78, 57, 0.16)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              zIndex: 20,
              transform: `scale(${cardPop})`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  backgroundColor: TRUETYM_COLORS.forest,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Img src={staticFile("truetym-logo-small.png")} style={{ width: 32, height: 32, objectFit: "contain" }} />
              </div>
              <div>
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 20, color: TRUETYM_COLORS.forest }}>
                  TrueTym Payroll
                </div>
                <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 15, color: TRUETYM_COLORS.emerald }}>
                  Ready in 4 steps
                </div>
              </div>
            </div>
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 24, color: TRUETYM_COLORS.emerald }}>✓</span>
          </div>
        )}
      </PriyaDeskStage>

      {/* Collapsing clutter items */}
      {collapse < 0.99 &&
        COLLAPSE_ITEMS.map((item, idx) => {
          const ox = Math.cos(item.angle0) * item.rX * (1 - collapse);
          const oy = (Math.sin(item.angle0) * item.rY - 30) * (1 - collapse);
          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) translate(${ox}px, ${oy}px) scale(${1 - collapse * 0.9})`,
                backgroundColor: "#F3F4F6",
                border: "3px solid #6B7280",
                color: "#374151",
                borderRadius: 18,
                padding: "16px 28px",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 22,
                opacity: 1 - collapse,
                zIndex: 25,
              }}
            >
              {item.label}
            </div>
          );
        })}

      <SceneCaptionPill name="FD Scene 7 caption">
        <span style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
          <Img src={staticFile("truetym-logo-small.png")} style={{ width: 34, height: 34, objectFit: "contain" }} />
          <span>The same month. Thirty minutes.</span>
        </span>
      </SceneCaptionPill>
    </div>
  );
};

export const FD07TheCut = Interactive.create({
  Component: FD07TheCutInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
