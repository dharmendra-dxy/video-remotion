import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { whipProgress } from "../anim";
import type { TransitionKind } from "../types";

export const BeatTransitionWrapper: React.FC<{
  readonly kind: TransitionKind;
  readonly children: React.ReactNode;
}> = ({ kind, children }) => {
  const frame = useCurrentFrame();

  if (kind === "whipLeft" || kind === "whipRight") {
    const p = whipProgress(frame, 5);
    const dir = kind === "whipLeft" ? 1 : -1;
    const dx = dir * p * 320;
    const ghostAlpha = p * 0.35;

    return (
      <AbsoluteFill>
        {p > 0.02 && (
          <AbsoluteFill
            style={{
              translate: `${dx + dir * 28}px 0px`,
              opacity: ghostAlpha,
            }}
          >
            {children}
          </AbsoluteFill>
        )}
        <AbsoluteFill style={{ translate: `${dx}px 0px` }}>
          {children}
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (kind === "wipe") {
    const pct = interpolate(frame, [0, 6], [100, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <AbsoluteFill style={{ clipPath: `inset(0 ${pct}% 0 0)` }}>
        {children}
      </AbsoluteFill>
    );
  }

  return <AbsoluteFill>{children}</AbsoluteFill>;
};
