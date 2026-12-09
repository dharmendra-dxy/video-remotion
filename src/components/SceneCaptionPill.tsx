import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import "../font";

type SceneCaptionPillInnerProps = {
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
  readonly variant?: "green" | "grey";
};

const SceneCaptionPillInner: React.FC<SceneCaptionPillInnerProps> = ({
  children,
  style,
  variant = "green",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isGrey = variant === "grey";

  return (
    <div
      style={{
        position: "absolute",
        bottom: 68,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 55,
        opacity: interpolate(frame, [0.25 * fps, 0.75 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        translate: interpolate(
          frame,
          [0.25 * fps, 0.8 * fps],
          ["0px 28px", "0px 0px"],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 200 }),
          },
        ),
      }}
    >
      <div
        style={{
          fontFamily: "Manrope",
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "#FFFFFF",
          backgroundColor: isGrey ? "#2B313A" : "#1C4E39",
          padding: "16px 38px",
          borderRadius: 9999,
          border: isGrey
            ? "2px solid rgba(220, 38, 38, 0.55)"
            : "2px solid rgba(141, 227, 43, 0.45)",
          boxShadow: isGrey
            ? "0 18px 40px rgba(0, 0, 0, 0.28)"
            : "0 18px 40px rgba(28, 78, 57, 0.22)",
          whiteSpace: "nowrap",
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const SceneCaptionPill = Interactive.create({
  Component: SceneCaptionPillInner,
  layout: "none",
  schema: {
    ...Interactive.textSchema,
    ...Interactive.backgroundSchema,
    ...Interactive.childrenSchema,
  },
});
