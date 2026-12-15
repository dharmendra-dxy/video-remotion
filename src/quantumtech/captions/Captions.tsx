import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_BLUE_COLORS, QT_COLORS, SAFE_ZONE } from "../theme";
import type { Beat, CaptionWord, QuantumThemeVariant } from "../types";

/**
 * Chunks caption words into short Devanagari phrases (max 4 words per chunk,
 * rendered across at most 2 lines) inside the Instagram safe zone (y <= 1500).
 */
const getChunkForTime = (
  words: readonly CaptionWord[],
  currentSec: number,
): readonly CaptionWord[] => {
  const MAX_WORDS = 6; // renders cleanly in <=2 lines of ~3-4 words each
  const chunks: CaptionWord[][] = [];
  for (let i = 0; i < words.length; i += MAX_WORDS) {
    chunks.push(words.slice(i, i + MAX_WORDS));
  }

  for (const chunk of chunks) {
    const first = chunk[0];
    const last = chunk[chunk.length - 1];
    if (currentSec >= first.startSec - 0.15 && currentSec <= last.endSec + 0.18) {
      return chunk;
    }
  }
  return chunks[0] ?? [];
};

export const Captions: React.FC<{
  readonly beat: Beat;
  readonly variant?: QuantumThemeVariant;
}> = ({ beat, variant = "dark" }) => {
  const frame = useCurrentFrame(); // Local frame inside beat Sequence
  const { fps } = useVideoConfig();
  const currentSec = beat.startSec + frame / fps;
  const isWhiteBlue = variant === "whiteBlue";

  const chunk = getChunkForTime(beat.captionWords, currentSec);
  if (chunk.length === 0) return null;

  const enterOpacity = interpolate(frame, [0, 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Position captions strictly above the 420px bottom unsafe zone (y <= 1500)
  return (
    <div
      style={{
        position: "absolute",
        bottom: SAFE_ZONE.bottom + 36,
        left: SAFE_ZONE.left,
        width: SAFE_ZONE.contentWidth,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: enterOpacity,
      }}
    >
      <div
        style={{
          padding: "16px 28px",
          borderRadius: 24,
          backgroundColor: isWhiteBlue
            ? "rgba(15, 45, 122, 0.94)"
            : "rgba(9, 11, 12, 0.84)",
          border: isWhiteBlue
            ? "2px solid rgba(56, 189, 248, 0.48)"
            : "1.5px solid rgba(255, 255, 255, 0.12)",
          boxShadow: isWhiteBlue
            ? "0 14px 36px rgba(29, 78, 216, 0.24)"
            : "0 14px 36px rgba(0, 0, 0, 0.5)",
          maxWidth: 840,
          textAlign: "center",
          lineHeight: 1.42,
        }}
      >
        {chunk.map((item, idx) => {
          const isActive =
            currentSec >= item.startSec && currentSec <= item.endSec + 0.08;
          const isPast = currentSec > item.endSec + 0.08;

          const activeColor = isWhiteBlue
            ? QT_BLUE_COLORS.accentLight
            : QT_COLORS.brand;

          return (
            <span
              key={`${item.word}-${idx}`}
              style={{
                display: "inline-block",
                marginRight: idx < chunk.length - 1 ? 12 : 0,
                fontFamily: `${FONT_DEVANAGARI}, ${FONT_LATIN}`,
                fontSize: 38,
                fontWeight: 800,
                color: isActive
                  ? activeColor
                  : isPast
                    ? QT_COLORS.white
                    : "rgba(255, 255, 255, 0.78)",
                scale: isActive ? "1.06" : "1",
              }}
            >
              {item.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
