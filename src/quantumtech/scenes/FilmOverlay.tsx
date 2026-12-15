import React from "react";
import { random, useCurrentFrame } from "remotion";
import type { QuantumThemeVariant } from "../types";

/**
 * Deterministic film grain + soft vignette overlay so 2D and 3D layers
 * inhabit the same visual world without color banding.
 */
export const FilmOverlay: React.FC<{
  readonly variant?: QuantumThemeVariant;
}> = ({ variant = "dark" }) => {
  const frame = useCurrentFrame();
  const isWhiteBlue = variant === "whiteBlue";
  // Shift deterministic offset every 2 frames for subtle organic grain without Math.random()
  const step = Math.floor(frame / 2);
  const ox = Math.round((random(`grain-x-${step}`) - 0.5) * 40);
  const oy = Math.round((random(`grain-y-${step}`) - 0.5) * 40);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isWhiteBlue
            ? "radial-gradient(ellipse at 50% 48%, rgba(255,255,255,0) 60%, rgba(191,219,254,0.34) 100%)"
            : "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 54%, rgba(2,5,10,0.48) 100%)",
        }}
      />
      {/* Deterministic SVG micro-grain */}
      <svg
        width="1160"
        height="2000"
        style={{
          position: "absolute",
          left: -40 + ox,
          top: -40 + oy,
          opacity: isWhiteBlue ? 0.035 : 0.06,
          mixBlendMode: isWhiteBlue ? "multiply" : "overlay",
        }}
      >
        <filter id="qt-film-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves={2}
            seed={(step % 17) + 1}
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#qt-film-grain)" />
      </svg>
    </div>
  );
};
