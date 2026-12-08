import React from "react";
import {
  Easing,
  Img,
  Interactive,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../../font";
import { TRUETYM_COLORS } from "../../theme";

const OE9CTAInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 0..44: Card wall collapses smoothly into center logo mark
  const collapseProg = interpolate(frame, [0, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.55, 0, 0.25, 1),
  });

  // Identical bookend end card to Video 1
  const fullLogoReveal = spring({
    frame: frame - 40,
    fps,
    config: { damping: 16, stiffness: 125 },
  });
  const taglinePop = spring({
    frame: frame - 56,
    fps,
    config: { damping: 17, stiffness: 125 },
  });
  const ctaPop = spring({
    frame: frame - 72,
    fps,
    config: { damping: 15, stiffness: 140 },
  });
  const buttonPulse = 1 + Math.sin(Math.max(0, frame - 96) * 0.14) * 0.025;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: TRUETYM_COLORS.forest,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 45%, #236147 0%, #1C4E39 52%, #123526 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 1100,
          height: 1100,
          borderRadius: 9999,
          background:
            "radial-gradient(circle, rgba(141,227,43,0.16) 0%, rgba(25,161,111,0.06) 45%, rgba(28,78,57,0) 70%)",
        }}
      />

      {/* Collapsing cards from Scene 8 wall (0..42f) */}
      {collapseProg < 0.99 &&
        [
          { x: -520, y: -260 },
          { x: 0, y: -280 },
          { x: 520, y: -260 },
          { x: -520, y: 240 },
          { x: 0, y: 260 },
          { x: 520, y: 240 },
        ].map((pos, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              width: 220,
              height: 150,
              borderRadius: 20,
              backgroundColor: "#FFFFFF",
              border: `3px solid ${TRUETYM_COLORS.lime}`,
              transform: `translate(${pos.x * (1 - collapseProg)}px, ${pos.y * (1 - collapseProg)}px) scale(${1 - collapseProg * 0.9})`,
              opacity: 1 - collapseProg,
            }}
          />
        ))}

      {/* Clean End Card Lockup (Bookend match with Video 1) */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          zIndex: 10,
        }}
      >
        <div
          style={{
            transform: `translateY(${interpolate(fullLogoReveal, [0, 1], [30, 0])}px) scale(${interpolate(fullLogoReveal, [0, 1], [0.82, 1])})`,
            opacity: interpolate(fullLogoReveal, [0, 0.35], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <Img
            src={staticFile("truetym-logo.png")}
            style={{ width: 640, height: 134, objectFit: "contain" }}
          />
        </div>

        <Interactive.Div
          name="OE End tagline"
          style={{
            fontFamily: "Manrope",
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "#FFFFFF",
            textAlign: "center",
            translate: interpolate(
              frame,
              [56, 76],
              ["0px 28px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 200 }),
              },
            ),
            opacity: interpolate(taglinePop, [0, 0.35], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          Every hour accounted for.
        </Interactive.Div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            marginTop: 12,
            transform: `translateY(${interpolate(ctaPop, [0, 1], [28, 0])}px) scale(${interpolate(ctaPop, [0, 1], [0.9, 1])})`,
            opacity: interpolate(ctaPop, [0, 0.35], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: "Manrope",
              fontSize: 42,
              fontWeight: 700,
              color: "rgba(255,255,255,0.92)",
              letterSpacing: "-0.01em",
            }}
          >
            truetym.com
          </span>
          <span style={{ fontFamily: "Manrope", fontSize: 42, fontWeight: 800, color: TRUETYM_COLORS.lime }}>
            ·
          </span>
          <div
            style={{
              backgroundColor: TRUETYM_COLORS.lime,
              color: TRUETYM_COLORS.forestDeep,
              fontFamily: "Manrope",
              fontSize: 36,
              fontWeight: 800,
              padding: "20px 48px",
              borderRadius: 9999,
              boxShadow: "0 18px 44px rgba(141, 227, 43, 0.32)",
              transform: `scale(${buttonPulse})`,
            }}
          >
            Start free
          </div>
        </div>
      </div>
    </div>
  );
};

export const OE9CTA = Interactive.create({
  Component: OE9CTAInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
