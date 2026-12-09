import React from "react";
import {
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../../font";
import { DayMinuteCounter } from "../../components/DayMinuteCounter";
import { PriyaDeskStage } from "../../components/PriyaDeskStage";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";

const SOURCES = [
  { label: "Email Thread", sub: "Fwd: Leave pls", frame: 14, rot: -7 },
  { label: "Chat Message", sub: "On half day today", frame: 36, rot: 5 },
  { label: "Signed Paper Form", sub: "Scanned PDF", frame: 58, rot: -4 },
  { label: "Notebook Line", sub: "14/10 - Casual", frame: 80, rot: 6 },
];

const FD03LeaveLOPInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Calculator appears at 144f; LOP typed -> erased -> typed again
  const calcPop = spring({
    frame: frame - 144,
    fps,
    config: { damping: 14, stiffness: 155 },
  });

  const calcDisplay =
    frame < 168
      ? "0.00"
      : frame < 192
        ? "LOP = 2,450"
        : frame < 214
          ? "CLEAR..."
          : "LOP = 3,120?";

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#E5E7EB",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <DayMinuteCounter mode="day" day={2} />

      <PriyaDeskStage act={1} mood="tired">
        {/* LEFT TRAY: 4 different leave sources piling in */}
        <div
          style={{
            position: "absolute",
            left: 55,
            top: 110,
            width: 340,
            display: "flex",
            flexDirection: "column",
            gap: 12,
            zIndex: 12,
          }}
        >
          <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 18, color: "#4B5563" }}>
            4 SEPARATE LEAVE TRAYS
          </div>
          {SOURCES.map((src) => {
            const enter = spring({
              frame: frame - src.frame,
              fps,
              config: { damping: 14, stiffness: 150 },
            });
            return (
              <div
                key={src.label}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "3px solid #9CA3AF",
                  borderRadius: 16,
                  padding: "14px 18px",
                  boxShadow: "0 12px 26px rgba(0,0,0,0.10)",
                  transform: `translateX(${interpolate(enter, [0, 1], [-220, 0])}px) rotate(${src.rot}deg)`,
                  opacity: interpolate(enter, [0, 0.2], [0, 1], { extrapolateRight: "clamp" }),
                }}
              >
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 19, color: "#1F2937" }}>
                  {src.label}
                </div>
                <div style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 15, color: "#6B7280" }}>
                  {src.sub}
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT: Manual LOP Spreadsheet + Calculator */}
        <div
          style={{
            position: "absolute",
            right: 55,
            top: 120,
            width: 420,
            backgroundColor: "#FFFFFF",
            border: "3px solid #6B7280",
            borderRadius: 18,
            padding: 20,
            boxShadow: "0 20px 50px rgba(0,0,0,0.14)",
            zIndex: 12,
          }}
        >
          <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 19, color: "#374151", marginBottom: 12 }}>
            LOP_Manual_Sheet.xlsx
          </div>
          {[
            { emp: "Maya", days: "2d", lop: frame >= 110 ? "₹ 3,120?" : "—" },
            { emp: "Rohan", days: "1d", lop: frame >= 132 ? "₹ 1,800" : "—" },
            { emp: "Neha", days: "0.5d", lop: frame >= 154 ? "₹ 950" : "—" },
          ].map((row) => (
            <div
              key={row.emp}
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 0.8fr 1fr",
                padding: "11px 10px",
                borderBottom: "2px solid #E5E7EB",
                fontFamily: "Manrope",
                fontWeight: 700,
                fontSize: 17,
                color: "#374151",
              }}
            >
              <span>{row.emp}</span>
              <span>{row.days}</span>
              <span style={{ textAlign: "right", color: row.lop.includes("?") ? "#DC2626" : "#1F2937" }}>
                {row.lop}
              </span>
            </div>
          ))}
        </div>

        {/* Calculator typing, erasing, retyping LOP */}
        {frame >= 142 && (
          <div
            style={{
              position: "absolute",
              right: 95,
              top: 345,
              width: 280,
              backgroundColor: "#374151",
              border: "4px solid #1F2937",
              borderRadius: 22,
              padding: 18,
              boxShadow: "0 22px 48px rgba(0,0,0,0.25)",
              zIndex: 20,
              transform: `scale(${calcPop})`,
            }}
          >
            <div
              style={{
                backgroundColor: "#D1D5DB",
                borderRadius: 10,
                padding: "12px 14px",
                textAlign: "right",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 24,
                color: calcDisplay.includes("?") ? "#DC2626" : "#111827",
                marginBottom: 12,
              }}
            >
              {calcDisplay}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
              {["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "C"].map((k) => (
                <div
                  key={k}
                  style={{
                    height: 36,
                    borderRadius: 8,
                    backgroundColor: k === "C" ? "#DC2626" : "#4B5563",
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Manrope",
                    fontWeight: 800,
                    fontSize: 16,
                  }}
                >
                  {k}
                </div>
              ))}
            </div>
          </div>
        )}
      </PriyaDeskStage>

      <SceneCaptionPill name="FD Scene 3 caption" variant="grey">
        Leave is in four places · LOP = calculated manually
      </SceneCaptionPill>
    </div>
  );
};

export const FD03LeaveLOP = Interactive.create({
  Component: FD03LeaveLOPInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
