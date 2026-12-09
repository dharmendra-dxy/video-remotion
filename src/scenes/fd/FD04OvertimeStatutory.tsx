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
import { FlatAvatar } from "../../components/FlatAvatar";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";

const FD04OvertimeStatutoryInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Part 1 (0..86): Supervisor shrugs with "~12 hrs?" thought bubble
  const supPop = spring({ frame, fps, config: { damping: 15, stiffness: 140 } });
  const isSheetMode = frame >= 84;

  // Part 2 (84..311): Monstrous 200-row spreadsheet + #REF! blinking + formula drag + 11 PM lamp
  const dragRowCount = Math.min(
    9,
    Math.floor(interpolate(frame, [112, 245], [1, 9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })),
  );
  const blinkRed = Math.floor(frame / 10) % 2 === 0;
  const nightMode = frame >= 195;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: nightMode ? "#1E242B" : "#E5E7EB",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <DayMinuteCounter mode="day" day={3} nightMode={nightMode} />

      {/* Warm 11 PM Desk Lamp glow when night clicks on */}
      {nightMode && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 22% 28%, rgba(253, 230, 138, 0.16) 0%, rgba(30, 36, 43, 0) 60%)",
            pointerEvents: "none",
          }}
        />
      )}

      {/* PART 1: Supervisor shrugging "~12 hrs?" */}
      {!isSheetMode && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            transform: `scale(${supPop})`,
          }}
        >
          <div
            style={{
              backgroundColor: "#FFFFFF",
              border: "4px solid #6B7280",
              borderRadius: 9999,
              padding: "20px 44px",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 42,
              color: "#DC2626",
              boxShadow: "0 18px 40px rgba(0,0,0,0.12)",
            }}
          >
            &ldquo;Uh... ~12 hrs?&rdquo;
          </div>
          <FlatAvatar size={190} shirtColor="#6B7280" hairColor="#374151" status="neutral" />
          <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 26, color: "#4B5563" }}>
            Shift Supervisor (Guessing from memory)
          </span>
        </div>
      )}

      {/* PART 2: Monstrous 200-Row Spreadsheet with PF, ESI, TDS, PT + #REF! blinking */}
      {isSheetMode && (
        <div
          style={{
            width: 1460,
            backgroundColor: nightMode ? "#262D36" : "#FFFFFF",
            border: `4px solid ${nightMode ? "#4B5563" : "#9CA3AF"}`,
            borderRadius: 24,
            boxShadow: "0 28px 70px rgba(0,0,0,0.28)",
            overflow: "hidden",
            marginBottom: 50,
          }}
        >
          {/* Formula bar */}
          <div
            style={{
              backgroundColor: nightMode ? "#1A2027" : "#F3F4F6",
              padding: "14px 24px",
              borderBottom: "2px solid #4B5563",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 20, color: nightMode ? "#D1D5DB" : "#374151" }}>
              fx =IF(D142&gt;40, ROUND((D142-40)*1.5*E142,0) - PF(12%) - ESI(0.75%) - TDS_SLAB(), #REF!)
            </span>
            <span style={{ backgroundColor: "#DC2626", color: "#FFFFFF", padding: "6px 16px", borderRadius: 8, fontFamily: "Manrope", fontWeight: 800, fontSize: 17 }}>
              ROW 142 / 200
            </span>
          </div>

          {/* Columns: Emp | OT | PF | ESI | TDS | PT */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 0.9fr 1fr 1fr 1fr 1fr",
              backgroundColor: nightMode ? "#323B46" : "#E5E7EB",
              padding: "12px 24px",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 20,
              color: nightMode ? "#F3F4F6" : "#1F2937",
            }}
          >
            <span>Employee</span>
            <span>OT Hrs</span>
            <span>PF</span>
            <span>ESI</span>
            <span>TDS</span>
            <span>PT</span>
          </div>

          {/* Rows filling down as cursor drags formula */}
          <div style={{ padding: "8px 24px 20px" }}>
            {Array.from({ length: 9 }, (_, r) => {
              const filled = r < dragRowCount;
              const isRefRow = r === 4;
              return (
                <div
                  key={r}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1.4fr 0.9fr 1fr 1fr 1fr 1fr",
                    padding: "10px 8px",
                    borderBottom: `1.5px solid ${nightMode ? "#374151" : "#E5E7EB"}`,
                    fontFamily: "Manrope",
                    fontWeight: 700,
                    fontSize: 18,
                    color: nightMode ? "#D1D5DB" : "#374151",
                    backgroundColor:
                      isRefRow && blinkRed
                        ? "rgba(220, 38, 38, 0.25)"
                        : "transparent",
                  }}
                >
                  <span>Emp #{138 + r}</span>
                  <span>{r === 2 ? "~12?" : "4.5h"}</span>
                  <span>{filled ? "₹ 1,800" : "…"}</span>
                  <span>{filled ? "₹ 340" : "…"}</span>
                  <span style={{ color: isRefRow ? "#EF4444" : undefined, fontWeight: isRefRow ? 800 : 700 }}>
                    {isRefRow ? "#REF!" : filled ? "₹ 4,200" : "…"}
                  </span>
                  <span>{filled ? "₹ 200" : "…"}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <SceneCaptionPill name="FD Scene 4 caption" variant="grey">
        PF · ESI · TDS · PT — every row, by hand
      </SceneCaptionPill>
    </div>
  );
};

export const FD04OvertimeStatutory = Interactive.create({
  Component: FD04OvertimeStatutoryInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
