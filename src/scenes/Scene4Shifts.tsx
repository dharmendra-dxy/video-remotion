import React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../font";
import { FlatAvatar } from "../components/FlatAvatar";
import { SceneCaptionPill } from "../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../theme";

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const SHIFTS = ["Morning", "Day", "Evening"];

type ChipSpec = {
  col: number;
  row: number;
  name: string;
  shirt: string;
  hair: string;
};

const ROSTER_CHIPS: ChipSpec[] = [
  { col: 0, row: 0, name: "Aarav", shirt: "#19A16F", hair: "#1C4E39" },
  { col: 0, row: 1, name: "Maya", shirt: "#1C4E39", hair: "#2D3748" },
  { col: 1, row: 0, name: "Rohan", shirt: "#22C58B", hair: "#1C4E39" },
  { col: 1, row: 2, name: "Neha", shirt: "#19A16F", hair: "#334155" },
  { col: 2, row: 1, name: "Kabir", shirt: "#1C4E39", hair: "#173D2D" },
  { col: 2, row: 2, name: "Sana", shirt: "#22C58B", hair: "#1C4E39" },
  { col: 3, row: 0, name: "Vikram", shirt: "#19A16F", hair: "#2D3748" },
  { col: 3, row: 1, name: "Priya", shirt: "#1C4E39", hair: "#173D2D" },
  { col: 4, row: 0, name: "Dev", shirt: "#22C58B", hair: "#1C4E39" },
  { col: 4, row: 2, name: "Ananya", shirt: "#19A16F", hair: "#334155" },
  { col: 5, row: 1, name: "Zoya", shirt: "#1C4E39", hair: "#173D2D" },
  { col: 6, row: 0, name: "Ishaan", shirt: "#22C58B", hair: "#1C4E39" },
];

const Scene4ShiftsInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const gridEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  // Swap between chip index 2 (col 1, row 0: Rohan) and chip index 7 (col 3, row 1: Priya)
  const swapProgress = interpolate(frame, [108, 154], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.25, 1),
  });

  // Checkmark stamp between swapped cells
  const stampPop = spring({
    frame: frame - 152,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  // Phone-call icon appears (162-190) then dissolves into dust (190-224)
  const phonePop = spring({
    frame: frame - 162,
    fps,
    config: { damping: 14, stiffness: 180 },
  });
  const dustProgress = interpolate(frame, [190, 224], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const cellW = 180;
  const cellH = 148;
  const labelW = 156;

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
      {/* Subtle mint backdrop accent */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 45%, #F3FBF7 0%, #FFFFFF 70%)",
        }}
      />

      {/* Weekly Roster Card */}
      <div
        style={{
          position: "relative",
          width: labelW + cellW * 7 + 48,
          backgroundColor: "#FFFFFF",
          borderRadius: 32,
          border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
          boxShadow: "0 26px 70px rgba(28, 78, 57, 0.12)",
          padding: 24,
          marginBottom: 72,
          transform: `scale(${interpolate(gridEnter, [0, 1], [0.92, 1])})`,
          opacity: interpolate(gridEnter, [0, 0.35], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "8px 14px 20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                padding: "8px 18px",
                borderRadius: 9999,
                backgroundColor: TRUETYM_COLORS.forest,
                color: TRUETYM_COLORS.lime,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 20,
              }}
            >
              ⚡ Smart Shift
            </div>
            <span
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 28,
                color: TRUETYM_COLORS.forest,
              }}
            >
              Weekly Roster · Auto-Assigned
            </span>
          </div>
          <div
            style={{
              fontFamily: "Manrope",
              fontWeight: 700,
              fontSize: 20,
              color: TRUETYM_COLORS.emerald,
              backgroundColor: TRUETYM_COLORS.mintSurface,
              padding: "8px 20px",
              borderRadius: 9999,
            }}
          >
            100% Coverage
          </div>
        </div>

        {/* Grid Header Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `${labelW}px repeat(7, ${cellW}px)`,
            marginBottom: 10,
          }}
        >
          <div />
          {DAYS.map((day, dIdx) => (
            <div
              key={day}
              style={{
                textAlign: "center",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 22,
                color: dIdx >= 5 ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.forest,
                paddingBottom: 8,
              }}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Grid Body */}
        <div style={{ position: "relative" }}>
          {SHIFTS.map((shift) => (
            <div
              key={shift}
              style={{
                display: "grid",
                gridTemplateColumns: `${labelW}px repeat(7, ${cellW}px)`,
                alignItems: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  fontSize: 22,
                  color: TRUETYM_COLORS.mutedInk,
                  paddingRight: 16,
                }}
              >
                {shift}
              </div>
              {DAYS.map((day) => (
                <div
                  key={`${shift}-${day}`}
                  style={{
                    width: cellW - 10,
                    height: cellH - 10,
                    margin: 5,
                    borderRadius: 18,
                    backgroundColor: TRUETYM_COLORS.mintBg,
                    border: `2px dashed ${TRUETYM_COLORS.mintBorder}`,
                  }}
                />
              ))}
            </div>
          ))}

          {/* Raining Avatar Chips snapping left-to-right */}
          {ROSTER_CHIPS.map((chip, idx) => {
            // Left-to-right stagger based on col
            const dropStart = 12 + chip.col * 10 + chip.row * 3;
            const dropSpring = spring({
              frame: frame - dropStart,
              fps,
              config: { damping: 14, stiffness: 165 },
            });

            const baseX = labelW + chip.col * cellW + 9;
            const baseY = chip.row * cellH + 9;

            // Arc swap for idx === 2 (col 1, row 0) and idx === 7 (col 3, row 1)
            let swapOffsetX = 0;
            let swapOffsetY = 0;
            let liftScale = 1;
            if (idx === 2) {
              const targetX = (3 - 1) * cellW;
              const targetY = (1 - 0) * cellH;
              swapOffsetX = interpolate(swapProgress, [0, 1], [0, targetX]);
              swapOffsetY =
                interpolate(swapProgress, [0, 1], [0, targetY]) -
                Math.sin(swapProgress * Math.PI) * 95;
              liftScale = 1 + Math.sin(swapProgress * Math.PI) * 0.14;
            } else if (idx === 7) {
              const targetX = (1 - 3) * cellW;
              const targetY = (0 - 1) * cellH;
              swapOffsetX = interpolate(swapProgress, [0, 1], [0, targetX]);
              swapOffsetY =
                interpolate(swapProgress, [0, 1], [0, targetY]) +
                Math.sin(swapProgress * Math.PI) * 95;
              liftScale = 1 + Math.sin(swapProgress * Math.PI) * 0.14;
            }

            const rainY = interpolate(dropSpring, [0, 1], [-360, 0]);
            const isSwapChip = idx === 2 || idx === 7;

            return (
              <div
                key={chip.name}
                style={{
                  position: "absolute",
                  left: baseX + swapOffsetX,
                  top: baseY + swapOffsetY + rainY,
                  width: cellW - 18,
                  height: cellH - 18,
                  borderRadius: 16,
                  backgroundColor:
                    isSwapChip && swapProgress > 0.05 && swapProgress < 0.98
                      ? "#ECFDF5"
                      : "#FFFFFF",
                  border: `2.5px solid ${
                    isSwapChip && swapProgress > 0.1
                      ? TRUETYM_COLORS.emerald
                      : TRUETYM_COLORS.mintBorder
                  }`,
                  boxShadow:
                    liftScale > 1.01
                      ? "0 20px 38px rgba(25, 161, 111, 0.28)"
                      : "0 8px 18px rgba(28, 78, 57, 0.08)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  zIndex: isSwapChip ? 20 : 5,
                  transform: `scale(${interpolate(dropSpring, [0, 1], [0.7, 1]) * liftScale})`,
                  opacity: interpolate(dropSpring, [0, 0.2], [0, 1], {
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <FlatAvatar
                  size={60}
                  shirtColor={chip.shirt}
                  hairColor={chip.hair}
                  status="green"
                  badge={isSwapChip && stampPop > 0.3 ? "check" : "none"}
                />
                <span
                  style={{
                    fontFamily: "Manrope",
                    fontWeight: 800,
                    fontSize: 17,
                    color: TRUETYM_COLORS.forest,
                  }}
                >
                  {chip.name}
                </span>
              </div>
            );
          })}

          {/* Swap arc dashed guide + Checkmark Stamp landing between swapped chips */}
          {swapProgress > 0.05 && (
            <svg
              width={cellW * 4}
              height={cellH * 2}
              viewBox={`0 0 ${cellW * 4} ${cellH * 2}`}
              style={{
                position: "absolute",
                left: labelW + cellW,
                top: 0,
                pointerEvents: "none",
                zIndex: 15,
              }}
            >
              <path
                d={`M ${cellW * 0.5} ${cellH * 0.5} Q ${cellW * 1.5} -40 ${cellW * 2.5} ${cellH * 1.5}`}
                fill="none"
                stroke={TRUETYM_COLORS.emerald}
                strokeWidth="4"
                strokeDasharray="10 8"
                opacity={interpolate(swapProgress, [0, 0.2, 0.9, 1], [0, 0.85, 0.85, 0.4])}
              />
            </svg>
          )}

          {frame >= 150 && (
            <div
              style={{
                position: "absolute",
                left: labelW + cellW * 2.5 - 40,
                top: cellH * 0.42 - 40,
                width: 80,
                height: 80,
                borderRadius: 9999,
                backgroundColor: TRUETYM_COLORS.forest,
                border: `4px solid ${TRUETYM_COLORS.lime}`,
                boxShadow: "0 16px 34px rgba(28, 78, 57, 0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 30,
                transform: `scale(${interpolate(stampPop, [0, 1], [2.1, 1])})`,
                opacity: interpolate(stampPop, [0, 0.25], [0, 1], {
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <svg width="42" height="42" viewBox="0 0 24 24">
                <path
                  d="M 5 12.5 L 10 17.5 L 19 7"
                  fill="none"
                  stroke={TRUETYM_COLORS.lime}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* Phone-call icon appears and dissolves into dust */}
      {frame >= 162 && (
        <div
          style={{
            position: "absolute",
            right: 88,
            top: 90,
            width: 140,
            height: 140,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 40,
          }}
        >
          {/* Phone icon */}
          <div
            style={{
              width: 112,
              height: 112,
              borderRadius: 28,
              backgroundColor: "#FFFFFF",
              border: `3px solid ${TRUETYM_COLORS.forest}`,
              boxShadow: "0 16px 36px rgba(28, 78, 57, 0.20)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${interpolate(phonePop, [0, 1], [0.4, 1]) * (1 - dustProgress * 0.4)})`,
              opacity:
                interpolate(phonePop, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }) *
                (1 - dustProgress),
            }}
          >
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
              <path
                d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
                stroke={TRUETYM_COLORS.forest}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line
                x1="3"
                y1="3"
                x2="21"
                y2="21"
                stroke={TRUETYM_COLORS.redAlert}
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Dust particles dispersing outward */}
          {dustProgress > 0 &&
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((p) => {
              const angle = (p / 12) * Math.PI * 2;
              const dist = dustProgress * (55 + (p % 3) * 28);
              const px = Math.cos(angle) * dist;
              const py = Math.sin(angle) * dist - dustProgress * 22;
              const r = 7 - (p % 3) * 1.8;
              return (
                <div
                  key={p}
                  style={{
                    position: "absolute",
                    width: r * 2,
                    height: r * 2,
                    borderRadius: 9999,
                    backgroundColor:
                      p % 2 === 0 ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.forest,
                    transform: `translate(${px}px, ${py}px) scale(${1 - dustProgress * 0.7})`,
                    opacity: interpolate(dustProgress, [0, 0.2, 1], [0, 0.9, 0]),
                  }}
                />
              );
            })}
        </div>
      )}

      {/* On-screen text */}
      <SceneCaptionPill name="Scene 4 caption">
        Smart Shift · Roster in minutes · Shift swap + approval
      </SceneCaptionPill>
    </div>
  );
};

export const Scene4Shifts = Interactive.create({
  Component: Scene4ShiftsInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
