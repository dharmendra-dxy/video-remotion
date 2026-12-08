import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import "../font";

type SceneCaptionPillInnerProps = {
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
};

const SceneCaptionPillInner: React.FC<SceneCaptionPillInnerProps> = ({
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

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
          backgroundColor: "#1C4E39",
          padding: "16px 38px",
          borderRadius: 9999,
          border: "2px solid rgba(141, 227, 43, 0.45)",
          boxShadow: "0 18px 40px rgba(28, 78, 57, 0.22)",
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
