import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ENTER, POP, breathingScale } from "./anim";
import { Captions } from "./captions/Captions";
import { FONT_DEVANAGARI, FONT_LATIN } from "./fonts";
import "./fonts";
import { BeatHeadline } from "./scenes/BeatHeadline";
import { FilmOverlay } from "./scenes/FilmOverlay";
import { buildPhrasedWords, getHookById } from "./scripts/hooks";
import { QT_BLUE_COLORS } from "./theme";
import type { Beat, HookDefinition, HookId } from "./types";

export type HookClipProps = {
  readonly hookId: Exclude<HookId, "default">;
  readonly brandName: string;
  readonly platformTag: string;
};

const HookVisualCard: React.FC<{
  readonly hook: HookDefinition;
}> = ({ hook }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 2), fps, config: POP });
  const badgeEnter = spring({ frame: Math.max(0, frame - 14), fps, config: ENTER });
  const pulse = 1 + Math.sin(frame * 0.14) * 0.025;

  const accent = hook.isSolution
    ? QT_BLUE_COLORS.brand
    : QT_BLUE_COLORS.danger;
  const softBg = hook.isSolution ? "#DBEAFE" : "#FEE2E2";

  const iconSymbol =
    hook.id === "hook-1-money-leak"
      ? "₹ ↘"
      : hook.id === "hook-2-missing-kids"
        ? "02?"
        : hook.id === "hook-3-small-town"
          ? "★"
          : hook.id === "hook-4-almirah"
            ? "🔒"
            : "📱";

  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        top: 520,
        width: 900,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 34,
      }}
    >
      <div
        style={{
          width: 780,
          borderRadius: 36,
          backgroundColor: QT_BLUE_COLORS.white,
          border: `3.5px solid ${accent}`,
          boxShadow: hook.isSolution
            ? "0 26px 64px rgba(29, 78, 216, 0.18)"
            : "14px 18px 0px rgba(15, 23, 42, 0.14)",
          padding: "46px 42px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          scale: `${interpolate(cardPop, [0, 1], [0.85, 1])}`,
        }}
      >
        <div
          style={{
            width: 132,
            height: 132,
            borderRadius: 36,
            backgroundColor: softBg,
            border: `3px solid ${accent}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_LATIN,
            fontSize: 52,
            fontWeight: 800,
            color: accent,
            scale: `${pulse}`,
            marginBottom: 28,
          }}
        >
          {iconSymbol}
        </div>

        <div
          style={{
            fontFamily: FONT_LATIN,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.09em",
            color: accent,
            marginBottom: 14,
          }}
        >
          {hook.badgeText}
        </div>

        <div
          style={{
            fontFamily: FONT_DEVANAGARI,
            fontSize: 42,
            fontWeight: 800,
            color: QT_BLUE_COLORS.ink,
            lineHeight: 1.32,
            maxWidth: 680,
          }}
        >
          “{hook.voText}”
        </div>

        <div
          style={{
            marginTop: 30,
            opacity: badgeEnter,
            translate: `0px ${interpolate(badgeEnter, [0, 1], [22, 0])}px`,
            padding: "14px 32px",
            borderRadius: 999,
            backgroundColor: accent,
            fontFamily: `${FONT_DEVANAGARI}, ${FONT_LATIN}`,
            fontSize: 26,
            fontWeight: 800,
            color: QT_BLUE_COLORS.white,
          }}
        >
          {hook.metricText}
        </div>
      </div>

      {/* Quantum Tech Digital footer tag */}
      <div
        style={{
          fontFamily: FONT_LATIN,
          fontSize: 22,
          fontWeight: 700,
          color: QT_BLUE_COLORS.brand,
          letterSpacing: "0.05em",
        }}
      >
        QUANTUM TECH DIGITAL • SCHOOL MANAGEMENT PLATFORM
      </div>
    </div>
  );
};

export const HookClip: React.FC<HookClipProps> = ({ hookId }) => {
  const frame = useCurrentFrame();
  const hook = getHookById(hookId) ?? getHookById("hook-1-money-leak")!;
  const stageScale = breathingScale(frame);

  const beat: Beat = {
    id: hook.id,
    startSec: 0,
    endSec: hook.durationSeconds,
    scene: "registerStack",
    transitionIn: "cut",
    isSolution: hook.isSolution,
    hindi: hook.hindi,
    latin: hook.latin,
    emotion: hook.emotion,
    captionWords: buildPhrasedWords([
      {
        text: hook.voText,
        startSec: 0.05,
        endSec: hook.durationSeconds - 0.35,
      },
    ]),
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: hook.isSolution
          ? QT_BLUE_COLORS.bgSoftBlue
          : QT_BLUE_COLORS.bgProblem,
        backgroundImage: hook.isSolution
          ? "radial-gradient(circle at 50% 42%, #FFFFFF 0%, #DBEAFE 100%)"
          : "linear-gradient(rgba(29, 78, 216, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(29, 78, 216, 0.05) 1px, transparent 1px)",
        backgroundSize: hook.isSolution ? undefined : "48px 48px",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill style={{ scale: `${stageScale}` }}>
        <HookVisualCard hook={hook} />
      </AbsoluteFill>
      <BeatHeadline beat={beat} isFirstBeat variant="whiteBlue" />
      <Captions beat={beat} variant="whiteBlue" />
      <FilmOverlay variant="whiteBlue" />
    </AbsoluteFill>
  );
};
