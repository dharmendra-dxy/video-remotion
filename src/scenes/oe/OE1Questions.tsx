import React from "react";
import {
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../../font";
import { MayaAvatar } from "../../components/MayaAvatar";
import { TRUETYM_COLORS } from "../../theme";

type BubbleSpec = {
  text: string;
  x: number;
  y: number;
  appearFrame: number;
  rot: number;
  size: "lg" | "md" | "sm";
  tint: "white" | "mint" | "forest";
};

const BUBBLES: BubbleSpec[] = [
  // First 5 question beats aligned with VO (3.5s, 4.8s, 5.9s, 7.2s, 8.2s)
  { text: "When do they start?", x: -330, y: -170, appearFrame: 102, rot: -5, size: "lg", tint: "white" },
  { text: "Did they show up?", x: 330, y: -160, appearFrame: 140, rot: 5, size: "lg", tint: "mint" },
  { text: "Are they on leave?", x: -350, y: 120, appearFrame: 174, rot: 4, size: "lg", tint: "mint" },
  { text: "How many hours?", x: 340, y: 125, appearFrame: 208, rot: -4, size: "lg", tint: "white" },
  { text: "What do they get paid?", x: 0, y: -255, appearFrame: 234, rot: 2, size: "lg", tint: "forest" },
  // Escalating ? bubbles crowding in around Maya (frames 240..274)
  { text: "?", x: -185, y: -85, appearFrame: 240, rot: -10, size: "md", tint: "white" },
  { text: "?", x: 185, y: -75, appearFrame: 244, rot: 11, size: "md", tint: "mint" },
  { text: "?", x: -195, y: 65, appearFrame: 248, rot: 8, size: "md", tint: "forest" },
  { text: "?", x: 195, y: 75, appearFrame: 252, rot: -9, size: "md", tint: "white" },
  { text: "?", x: -115, y: -165, appearFrame: 256, rot: -6, size: "sm", tint: "mint" },
  { text: "?", x: 120, y: -165, appearFrame: 260, rot: 7, size: "sm", tint: "white" },
  { text: "?", x: -110, y: 155, appearFrame: 264, rot: 9, size: "sm", tint: "white" },
  { text: "?", x: 115, y: 155, appearFrame: 268, rot: -8, size: "sm", tint: "forest" },
  { text: "?", x: 0, y: 185, appearFrame: 272, rot: 4, size: "md", tint: "mint" },
];

const OE1QuestionsInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Freeze cleanly at frame 278..300 for half-beat tension
  const evalFrame = Math.min(frame, 278);

  const mayaEnter = spring({
    frame: evalFrame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const mood =
    evalFrame >= 245
      ? "overwhelmed"
      : evalFrame >= 95
        ? "curious"
        : "happy";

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
      {/* Maya centered on empty white */}
      <div
        style={{
          transform: `scale(${interpolate(mayaEnter, [0, 1], [0.7, 1])})`,
          opacity: interpolate(mayaEnter, [0, 0.3], [0, 1], {
            extrapolateRight: "clamp",
          }),
          zIndex: 2,
        }}
      >
        <MayaAvatar size={210} status="neutral" mood={mood} showNameTag />
      </div>

      {/* Question bubbles popping around Maya */}
      {BUBBLES.map((b, idx) => {
        const pop = spring({
          frame: evalFrame - b.appearFrame,
          fps,
          config: { damping: 12, stiffness: 190 },
        });
        if (evalFrame < b.appearFrame) return null;

        const bg =
          b.tint === "forest"
            ? TRUETYM_COLORS.forest
            : b.tint === "mint"
              ? TRUETYM_COLORS.mintSurface
              : "#FFFFFF";
        const color =
          b.tint === "forest" ? TRUETYM_COLORS.lime : TRUETYM_COLORS.forest;
        const border =
          b.tint === "forest"
            ? TRUETYM_COLORS.lime
            : TRUETYM_COLORS.emerald;

        const pad =
          b.size === "lg"
            ? "18px 30px"
            : b.size === "md"
              ? "14px 26px"
              : "10px 20px";
        const fontSize = b.size === "lg" ? 30 : b.size === "md" ? 42 : 34;

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) translate(${b.x}px, ${b.y}px) rotate(${b.rot}deg) scale(${pop})`,
              backgroundColor: bg,
              color,
              border: `3px solid ${border}`,
              borderRadius: 9999,
              padding: pad,
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize,
              whiteSpace: "nowrap",
              boxShadow: "0 16px 38px rgba(28, 78, 57, 0.14)",
              zIndex: idx >= 5 ? 6 : 4,
              opacity: interpolate(pop, [0, 0.25], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            {b.text}
          </div>
        );
      })}
    </div>
  );
};

export const OE1Questions = Interactive.create({
  Component: OE1QuestionsInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
