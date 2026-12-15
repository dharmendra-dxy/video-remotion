import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  beatWordPunch,
  enterMotion,
  frameZeroEnterMotion,
  getEmotionMotion,
} from "../anim";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_BLUE_COLORS, QT_COLORS, SAFE_ZONE } from "../theme";
import type { Beat, QuantumThemeVariant } from "../types";

export const BeatHeadline: React.FC<{
  readonly beat: Beat;
  readonly isFirstBeat?: boolean;
  readonly variant?: QuantumThemeVariant;
}> = ({ beat, isFirstBeat = false, variant = "dark" }) => {
  const frame = useCurrentFrame(); // Local frame inside Sequence
  const { fps } = useVideoConfig();
  const profile = getEmotionMotion(beat.emotion);
  const isWhiteBlue = variant === "whiteBlue";

  const anim = isFirstBeat
    ? frameZeroEnterMotion(frame, fps)
    : enterMotion(frame, fps, 0, profile.usePop);

  const globalSec = beat.startSec + frame / fps;
  const punch = beatWordPunch(globalSec, beat.captionWords);

  // Subtle status badge above headline
  const badgeText = beat.isSolution
    ? "QUANTUM TECH DIGITAL • SOLUTION"
    : "REALITY CHECK";

  const pillBg = isWhiteBlue
    ? beat.isSolution
      ? "rgba(29, 78, 216, 0.1)"
      : "rgba(220, 38, 38, 0.1)"
    : beat.isSolution
      ? "rgba(248, 194, 13, 0.16)"
      : "rgba(229, 72, 77, 0.16)";

  const pillBorder = isWhiteBlue
    ? beat.isSolution
      ? "rgba(29, 78, 216, 0.38)"
      : "rgba(220, 38, 38, 0.4)"
    : beat.isSolution
      ? "rgba(248, 194, 13, 0.55)"
      : "rgba(229, 72, 77, 0.55)";

  const dotColor = isWhiteBlue
    ? beat.isSolution
      ? QT_BLUE_COLORS.brand
      : QT_BLUE_COLORS.danger
    : beat.isSolution
      ? QT_COLORS.brand
      : QT_COLORS.danger;

  const pillTextColor = isWhiteBlue
    ? beat.isSolution
      ? QT_BLUE_COLORS.brand
      : QT_BLUE_COLORS.danger
    : beat.isSolution
      ? QT_COLORS.brand
      : "#FCA5A5";

  const headlineColor = isWhiteBlue
    ? beat.isSolution
      ? QT_BLUE_COLORS.brandDeep
      : QT_BLUE_COLORS.ink
    : beat.isSolution
      ? QT_COLORS.white
      : QT_COLORS.paper;

  const subColor = isWhiteBlue
    ? beat.isSolution
      ? QT_BLUE_COLORS.brandBright
      : QT_BLUE_COLORS.muted
    : beat.isSolution
      ? QT_COLORS.brand
      : "#D6CFC0";

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_ZONE.top + 14,
        left: SAFE_ZONE.left,
        width: SAFE_ZONE.contentWidth,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        pointerEvents: "none",
        opacity: anim.opacity,
        translate: `0px ${anim.translateY}px`,
        scale: `${anim.scale * punch}`,
      }}
    >
      {/* Top pill tag */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 24px",
          borderRadius: 999,
          backgroundColor: pillBg,
          border: `2px solid ${pillBorder}`,
          marginBottom: 20,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: dotColor,
          }}
        />
        <span
          style={{
            fontFamily: FONT_LATIN,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: pillTextColor,
          }}
        >
          {badgeText}
        </span>
      </div>

      {/* Main bold Devanagari headline */}
      <div
        style={{
          fontFamily: FONT_DEVANAGARI,
          fontSize: 64,
          fontWeight: 800,
          lineHeight: 1.18,
          color: headlineColor,
          textShadow: isWhiteBlue
            ? "0 4px 18px rgba(15, 23, 42, 0.08)"
            : "0 8px 32px rgba(0, 0, 0, 0.65)",
          maxWidth: 900,
        }}
      >
        {beat.hindi}
      </div>

      {/* Secondary support line */}
      {beat.latin && (
        <div
          style={{
            marginTop: 14,
            fontFamily: `${FONT_DEVANAGARI}, ${FONT_LATIN}`,
            fontSize: 31,
            fontWeight: 600,
            lineHeight: 1.3,
            color: subColor,
            textShadow: isWhiteBlue
              ? "none"
              : "0 4px 18px rgba(0, 0, 0, 0.55)",
          }}
        >
          {beat.latin}
        </div>
      )}
    </div>
  );
};
