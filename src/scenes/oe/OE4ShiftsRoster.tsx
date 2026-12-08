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
import { FlatAvatar } from "../../components/FlatAvatar";
import { MayaAvatar } from "../../components/MayaAvatar";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TimelineSpine } from "../../components/TimelineSpine";
import { TRUETYM_COLORS } from "../../theme";

const ADMIN_DAYS = ["MON", "TUE", "WED", "THU", "FRI"];
const ADMIN_ROWS = ["Morning", "Day", "Evening"];

type CellChip = {
  col: number;
  row: number;
  name: string;
  isMaya?: boolean;
  isSmartFill?: boolean;
  shirt: string;
};

const BASE_CHIPS: CellChip[] = [
  { col: 0, row: 0, name: "Maya", isMaya: true, shirt: "#19A16F" },
  { col: 0, row: 1, name: "Aarav", shirt: "#1C4E39" },
  { col: 1, row: 0, name: "Rohan", shirt: "#22C58B" },
  { col: 1, row: 2, name: "Neha", shirt: "#19A16F" },
  { col: 2, row: 1, name: "Kabir", shirt: "#1C4E39" },
  { col: 3, row: 0, name: "Maya", isMaya: true, shirt: "#19A16F" },
  { col: 3, row: 1, name: "Priya", shirt: "#22C58B" },
  { col: 4, row: 0, name: "Dev", shirt: "#1C4E39" },
  { col: 4, row: 2, name: "Sana", shirt: "#19A16F" },
  // Three empty cells auto-filled by Smart Shift
  { col: 1, row: 1, name: "Zoya", isSmartFill: true, shirt: "#22C58B" },
  { col: 2, row: 0, name: "Ishaan", isSmartFill: true, shirt: "#19A16F" },
  { col: 3, row: 2, name: "Ananya", isSmartFill: true, shirt: "#1C4E39" },
];

const OE4ShiftsRosterInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });
  const rightEnter = spring({ frame: frame - 14, fps, config: { damping: 16, stiffness: 130 } });

  // Empty gap cells pulse before Smart Shift auto-fill (140..176)
  const pulseGlow =
    frame >= 140 && frame < 182
      ? 0.5 + 0.5 * Math.sin((frame - 140) * 0.35)
      : 0;

  // Smart Shift stamp (178..214)
  const smartStamp = spring({
    frame: frame - 178,
    fps,
    config: { damping: 13, stiffness: 185 },
  });

  // Swap between col 1 row 0 (Rohan) and col 3 row 1 (Priya) at 222..268
  const swapProgress = interpolate(frame, [222, 268], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.25, 1),
  });
  const swapCheck = spring({
    frame: frame - 266,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const cellW = 148;
  const cellH = 128;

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
      {/* Persistent Central Spine */}
      <TimelineSpine activeNode="shifts" />

      {/* LEFT PANEL (Employee): Maya's "My Shift" phone */}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 125,
          width: 440,
          height: 690,
          borderRadius: 48,
          backgroundColor: "#FFFFFF",
          border: `9px solid ${TRUETYM_COLORS.forest}`,
          boxShadow: "0 26px 70px rgba(28, 78, 57, 0.16)",
          padding: "28px 26px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transform: `translateX(${interpolate(leftEnter, [0, 1], [-80, 0])}px)`,
          opacity: interpolate(leftEnter, [0, 0.3], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        {/* Top Employee Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <MayaAvatar size={64} status="green" badge="check" />
            <div>
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.forest }}>
                My Shift
              </div>
              <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 16, color: TRUETYM_COLORS.emerald }}>
                Employee View
              </div>
            </div>
          </div>
          <div
            style={{
              backgroundColor: TRUETYM_COLORS.mintSurface,
              color: TRUETYM_COLORS.forest,
              padding: "6px 14px",
              borderRadius: 9999,
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 15,
            }}
          >
            Site A
          </div>
        </div>

        {/* Clean Glanceable Week Strip: Mon–Fri · 9:00–18:00 · Site A */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {ADMIN_DAYS.map((day, idx) => {
            const rowPop = spring({
              frame: frame - (20 + idx * 8),
              fps,
              config: { damping: 16, stiffness: 150 },
            });
            return (
              <div
                key={day}
                style={{
                  borderRadius: 18,
                  backgroundColor: TRUETYM_COLORS.mintBg,
                  border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transform: `scale(${interpolate(rowPop, [0, 1], [0.92, 1])})`,
                  opacity: interpolate(rowPop, [0, 0.3], [0, 1], {
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 20, color: TRUETYM_COLORS.forest }}>
                  {day}
                </span>
                <span style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 19, color: TRUETYM_COLORS.emerald }}>
                  9:00–18:00
                </span>
                <span
                  style={{
                    backgroundColor: TRUETYM_COLORS.forest,
                    color: TRUETYM_COLORS.lime,
                    padding: "4px 12px",
                    borderRadius: 9999,
                    fontFamily: "Manrope",
                    fontWeight: 800,
                    fontSize: 14,
                  }}
                >
                  Site A
                </span>
              </div>
            );
          })}
        </div>

        <div
          style={{
            backgroundColor: TRUETYM_COLORS.forest,
            color: "#FFFFFF",
            padding: "14px 20px",
            borderRadius: 18,
            textAlign: "center",
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 18,
          }}
        >
          Mon–Fri · 9:00–18:00 · Site A
        </div>
      </div>

      {/* RIGHT PANEL (Admin): Roster Grid + Smart Shift + Swap */}
      <div
        style={{
          position: "absolute",
          right: 72,
          top: 145,
          width: 820,
          backgroundColor: "#FFFFFF",
          borderRadius: 32,
          border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
          boxShadow: "0 24px 64px rgba(28, 78, 57, 0.12)",
          padding: "24px 26px",
          transform: `translateX(${interpolate(rightEnter, [0, 1], [80, 0])}px)`,
          opacity: interpolate(rightEnter, [0, 0.3], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 26, color: TRUETYM_COLORS.forest }}>
              Admin Roster Builder
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 16, color: TRUETYM_COLORS.mutedInk }}>
              Auto-fill &amp; 1-tap swap approvals
            </div>
          </div>

          {frame >= 176 && (
            <div
              style={{
                backgroundColor: TRUETYM_COLORS.forest,
                color: TRUETYM_COLORS.lime,
                border: `3px solid ${TRUETYM_COLORS.lime}`,
                padding: "8px 20px",
                borderRadius: 9999,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 20,
                transform: `scale(${smartStamp})`,
              }}
            >
              ⚡ Smart Shift
            </div>
          )}
        </div>

        {/* Day Headers */}
        <div style={{ display: "grid", gridTemplateColumns: `repeat(5, ${cellW}px)`, gap: 6, marginBottom: 8 }}>
          {ADMIN_DAYS.map((d) => (
            <div key={d} style={{ textAlign: "center", fontFamily: "Manrope", fontWeight: 800, fontSize: 18, color: TRUETYM_COLORS.forest }}>
              {d}
            </div>
          ))}
        </div>

        {/* 5x3 Grid */}
        <div style={{ position: "relative" }}>
          {ADMIN_ROWS.map((rName, rIdx) => (
            <div
              key={rName}
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(5, ${cellW}px)`,
                gap: 6,
                marginBottom: 6,
              }}
            >
              {ADMIN_DAYS.map((d, cIdx) => {
                const isGapCell =
                  (cIdx === 1 && rIdx === 1) ||
                  (cIdx === 2 && rIdx === 0) ||
                  (cIdx === 3 && rIdx === 2);
                return (
                  <div
                    key={`${rName}-${d}`}
                    style={{
                      height: cellH,
                      borderRadius: 16,
                      backgroundColor:
                        isGapCell && pulseGlow > 0.1
                          ? `rgba(141, 227, 43, ${0.12 + pulseGlow * 0.25})`
                          : TRUETYM_COLORS.mintBg,
                      border: `2px dashed ${
                        isGapCell && pulseGlow > 0.1
                          ? TRUETYM_COLORS.emerald
                          : TRUETYM_COLORS.mintBorder
                      }`,
                    }}
                  />
                );
              })}
            </div>
          ))}

          {/* Raining & Smart-Filled Chips */}
          {BASE_CHIPS.map((chip, idx) => {
            const dropStart = chip.isSmartFill
              ? 182 + (idx % 3) * 7
              : 32 + chip.col * 15 + chip.row * 5;
            const drop = spring({
              frame: frame - dropStart,
              fps,
              config: { damping: 14, stiffness: 165 },
            });

            const baseX = chip.col * (cellW + 6) + 6;
            const baseY = chip.row * (cellH + 6) + 6;

            // Swap Rohan (col 1, row 0) and Priya (col 3, row 1)
            let offX = 0;
            let offY = 0;
            let lift = 1;
            const isSwap =
              (chip.col === 1 && chip.row === 0) ||
              (chip.col === 3 && chip.row === 1);
            if (chip.col === 1 && chip.row === 0) {
              offX = interpolate(swapProgress, [0, 1], [0, 2 * (cellW + 6)]);
              offY =
                interpolate(swapProgress, [0, 1], [0, 1 * (cellH + 6)]) -
                Math.sin(swapProgress * Math.PI) * 75;
              lift = 1 + Math.sin(swapProgress * Math.PI) * 0.12;
            } else if (chip.col === 3 && chip.row === 1) {
              offX = interpolate(swapProgress, [0, 1], [0, -2 * (cellW + 6)]);
              offY =
                interpolate(swapProgress, [0, 1], [0, -1 * (cellH + 6)]) +
                Math.sin(swapProgress * Math.PI) * 75;
              lift = 1 + Math.sin(swapProgress * Math.PI) * 0.12;
            }

            return (
              <div
                key={`${chip.name}-${chip.col}-${chip.row}`}
                style={{
                  position: "absolute",
                  left: baseX + offX,
                  top: baseY + offY + interpolate(drop, [0, 1], [-220, 0]),
                  width: cellW - 12,
                  height: cellH - 12,
                  borderRadius: 14,
                  backgroundColor: chip.isMaya ? "#DCFCE7" : "#FFFFFF",
                  border: `2.5px solid ${
                    isSwap && swapProgress > 0.1
                      ? TRUETYM_COLORS.emerald
                      : chip.isSmartFill
                        ? TRUETYM_COLORS.lime
                        : TRUETYM_COLORS.mintBorder
                  }`,
                  boxShadow: "0 8px 18px rgba(28, 78, 57, 0.09)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4,
                  zIndex: isSwap ? 20 : 6,
                  transform: `scale(${interpolate(drop, [0, 1], [0.65, 1]) * lift})`,
                  opacity: interpolate(drop, [0, 0.2], [0, 1], {
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                {chip.isMaya ? (
                  <MayaAvatar
                    size={50}
                    status="green"
                    badge={swapCheck > 0.3 ? "check" : "none"}
                  />
                ) : (
                  <FlatAvatar
                    size={50}
                    shirtColor={chip.shirt}
                    status="green"
                    badge={isSwap && swapCheck > 0.3 ? "check" : "none"}
                  />
                )}
                <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 15, color: TRUETYM_COLORS.forest }}>
                  {chip.name}
                </span>
              </div>
            );
          })}

          {/* ✓ stamp landing cleanly at the intersection between swapped chips */}
          {frame >= 264 && (
            <div
              style={{
                position: "absolute",
                left: 2.0 * (cellW + 6) - 33,
                top: 1.0 * (cellH + 6) - 33,
                width: 60,
                height: 60,
                borderRadius: 9999,
                backgroundColor: TRUETYM_COLORS.forest,
                border: `4px solid ${TRUETYM_COLORS.lime}`,
                boxShadow: "0 14px 30px rgba(28, 78, 57, 0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 30,
                transform: `scale(${interpolate(swapCheck, [0, 1], [2, 1])})`,
              }}
            >
              <span style={{ color: TRUETYM_COLORS.lime, fontWeight: 800, fontSize: 30 }}>✓</span>
            </div>
          )}
        </div>
      </div>

      <SceneCaptionPill name="OE Scene 4 caption">
        My Shift · Roster in minutes · Smart Shift · Shift swap + approval
      </SceneCaptionPill>
    </div>
  );
};

export const OE4ShiftsRoster = Interactive.create({
  Component: OE4ShiftsRosterInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
