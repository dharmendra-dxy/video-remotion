import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  beatWordPunch,
  enterMotion,
  frameZeroEnterMotion,
  getEmotionMotion,
} from "../anim";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_COLORS, SAFE_ZONE } from "../theme";
import type { Beat } from "../types";

export const BeatHeadline: React.FC<{
  readonly beat: Beat;
  readonly isFirstBeat?: boolean;
}> = ({ beat, isFirstBeat = false }) => {
  const frame = useCurrentFrame(); // Local frame inside Sequence
  const { fps } = useVideoConfig();
  const profile = getEmotionMotion(beat.emotion);

  const anim = isFirstBeat
    ? frameZeroEnterMotion(frame, fps)
    : enterMotion(frame, fps, 0, profile.usePop);

  const globalSec = beat.startSec + frame / fps;
  const punch = beatWordPunch(globalSec, beat.captionWords);

  // Subtle status badge above headline
  const badgeText = beat.isSolution
    ? "QUANTUM TECH DIGITAL • SOLUTION"
    : "REALITY CHECK";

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
          backgroundColor: beat.isSolution
            ? "rgba(248, 194, 13, 0.16)"
            : "rgba(229, 72, 77, 0.16)",
          border: `2px solid ${
            beat.isSolution ? "rgba(248, 194, 13, 0.55)" : "rgba(229, 72, 77, 0.55)"
          }`,
          marginBottom: 22,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: beat.isSolution ? QT_COLORS.brand : QT_COLORS.danger,
          }}
        />
        <span
          style={{
            fontFamily: FONT_LATIN,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: beat.isSolution ? QT_COLORS.brand : "#FCA5A5",
          }}
        >
          {badgeText}
        </span>
      </div>

      {/* Main bold Devanagari headline */}
      <div
        style={{
          fontFamily: FONT_DEVANAGARI,
          fontSize: 66,
          fontWeight: 800,
          lineHeight: 1.18,
          color: beat.isSolution ? QT_COLORS.white : QT_COLORS.paper,
          textShadow: "0 8px 32px rgba(0, 0, 0, 0.65)",
          maxWidth: 880,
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
            fontSize: 32,
            fontWeight: 600,
            lineHeight: 1.3,
            color: beat.isSolution ? QT_COLORS.brand : "#D6CFC0",
            textShadow: "0 4px 18px rgba(0, 0, 0, 0.55)",
          }}
        >
          {beat.latin}
        </div>
      )}
    </div>
  );
};
