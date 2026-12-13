import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { POP } from "../anim";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_COLORS } from "../theme";

type ChipMeta = {
  readonly label: string;
  readonly hindiSub: string;
  readonly color: string;
  readonly x: number;
  readonly y: number;
};

const CHIP_POSITIONS: readonly Omit<ChipMeta, "label">[] = [
  { hindiSub: "अनुपस्थित अलर्ट", color: QT_COLORS.danger, x: 82, y: 580 },
  { hindiSub: "देरी से आने पर", color: QT_COLORS.brand, x: 700, y: 690 },
  { hindiSub: "जल्दी छुट्टी", color: QT_COLORS.accent, x: 82, y: 980 },
  { hindiSub: "गेट पास मंजूरी", color: QT_COLORS.ok, x: 690, y: 1080 },
];

export const FeatureChips2D: React.FC<{
  readonly chips: readonly string[];
}> = ({ chips }) => {
  const frame = useCurrentFrame(); // Local frame inside Beat 5 (0..270)
  const { fps } = useVideoConfig();

  // Keep orbiting chips visible during the phone-orbit half (0..158),
  // then smoothly zip away when SmartCardTap3D takes center stage at 158.
  const exitOpacity = interpolate(frame, [146, 158], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (exitOpacity <= 0.01) return null;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity: exitOpacity,
      }}
    >
      {chips.map((label, idx) => {
        const pos = CHIP_POSITIONS[idx % CHIP_POSITIONS.length];
        const delay = 6 + idx * 4; // staggered 4 frames apart
        const sp = spring({
          frame: Math.max(0, frame - delay),
          fps,
          config: POP,
        });

        const bobY = Math.sin((frame + idx * 18) * 0.08) * 7;
        const scale = interpolate(sp, [0, 1], [0.4, 1]);
        const opacity = interpolate(Math.max(0, frame - delay), [0, 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={label}
            style={{
              position: "absolute",
              left: pos.x,
              top: pos.y + bobY,
              opacity,
              scale: `${scale}`,
              padding: "16px 24px",
              borderRadius: 24,
              backgroundColor: "rgba(10, 16, 24, 0.92)",
              border: `2px solid ${pos.color}`,
              boxShadow: `0 16px 36px rgba(0, 0, 0, 0.55), 0 0 24px ${pos.color}33`,
              display: "flex",
              alignItems: "center",
              gap: 14,
              minWidth: 270,
            }}
          >
            {/* Status Icon Dot */}
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 12,
                backgroundColor: `${pos.color}26`,
                border: `2px solid ${pos.color}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_LATIN,
                fontSize: 18,
                fontWeight: 800,
                color: pos.color,
              }}
            >
              ✓
            </div>
            <div>
              <div
                style={{
                  fontFamily: FONT_LATIN,
                  fontSize: 24,
                  fontWeight: 800,
                  color: QT_COLORS.white,
                  letterSpacing: "0.04em",
                }}
              >
                {label}
              </div>
              <div
                style={{
                  fontFamily: FONT_DEVANAGARI,
                  fontSize: 19,
                  fontWeight: 600,
                  color: pos.color,
                }}
              >
                {pos.hindiSub}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
