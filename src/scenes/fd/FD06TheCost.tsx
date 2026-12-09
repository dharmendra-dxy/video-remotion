import React from "react";
import { Interactive, useCurrentFrame } from "remotion";
import "../../font";
import { DayMinuteCounter } from "../../components/DayMinuteCounter";
import { PriyaDeskStage } from "../../components/PriyaDeskStage";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";

const ORBIT_ITEMS = [
  { label: "Paper Register", rX: 460, rY: 230, angle0: 0 },
  { label: "200-Row Sheet", rX: 490, rY: 245, angle0: Math.PI * 0.4 },
  { label: "Crooked Payslip", rX: 450, rY: 220, angle0: Math.PI * 0.8 },
  { label: "#REF! Error", rX: 480, rY: 240, angle0: Math.PI * 1.2 },
  { label: "4 Leave Trays", rX: 470, rY: 235, angle0: Math.PI * 1.6 },
];

const FD06TheCostInner: React.FC = () => {
  const frame = useCurrentFrame();

  // Slow uncomfortable orbit around Priya's exact center position (matched to Scene 7!)
  const slowSpin = frame * 0.012;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#1E242B",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <DayMinuteCounter mode="day" day={5} nightMode />

      {/* Warm 11 PM lamp glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 26% 32%, rgba(253, 230, 138, 0.14) 0%, rgba(30, 36, 43, 0) 58%)",
        }}
      />

      {/* Priya centered at the exact same desk/chair/frame position */}
      <PriyaDeskStage act={1} mood="stressed" nightLamp />

      {/* Slow uncomfortable orbit of paper, spreadsheets & unfinished payslips */}
      {ORBIT_ITEMS.map((item, idx) => {
        const angle = item.angle0 + slowSpin;
        const ox = Math.cos(angle) * item.rX;
        const oy = Math.sin(angle) * item.rY - 30;
        const isErr = item.label.includes("#REF!");
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) translate(${ox}px, ${oy}px) rotate(${Math.sin(angle) * 6}deg)`,
              backgroundColor: isErr ? "#FEE2E2" : "#F3F4F6",
              border: `3px solid ${isErr ? "#DC2626" : "#6B7280"}`,
              color: isErr ? "#B91C1C" : "#374151",
              borderRadius: 18,
              padding: "16px 28px",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 23,
              boxShadow: "0 18px 40px rgba(0,0,0,0.32)",
              zIndex: 20,
            }}
          >
            {item.label}
          </div>
        );
      })}

      <SceneCaptionPill name="FD Scene 6 caption" variant="grey">
        5 days × 12 months = 60 days a year
      </SceneCaptionPill>
    </div>
  );
};

export const FD06TheCost = Interactive.create({
  Component: FD06TheCostInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
