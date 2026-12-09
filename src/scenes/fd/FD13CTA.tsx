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

const FD13CTAInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Finished payslip shrinks to center -> TrueTym logo resolves over it
  const shrink = interpolate(frame, [0, 34], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.55, 0, 0.25, 1),
  });

  const fullLogoReveal = spring({
    frame: frame - 28,
    fps,
    config: { damping: 16, stiffness: 125 },
  });
  const taglinePop = spring({
    frame: frame - 44,
    fps,
    config: { damping: 17, stiffness: 125 },
  });
  const ctaPop = spring({
    frame: frame - 58,
    fps,
    config: { damping: 15, stiffness: 140 },
  });
  const buttonPulse = 1 + Math.sin(Math.max(0, frame - 80) * 0.14) * 0.025;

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

      {/* Shrinking finished payslip */}
      {shrink > 0.02 && (
        <div
          style={{
            position: "absolute",
            width: 440,
            height: 480,
            borderRadius: 28,
            backgroundColor: TRUETYM_COLORS.forest,
            border: `4px solid ${TRUETYM_COLORS.lime}`,
            transform: `scale(${shrink})`,
            opacity: shrink,
          }}
        />
      )}

      {/* Identical End Card Lockup */}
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
          name="FD End tagline"
          style={{
            fontFamily: "Manrope",
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "#FFFFFF",
            textAlign: "center",
            translate: interpolate(
              frame,
              [44, 64],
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
          Payroll that&apos;s already done.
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

export const FD13CTA = Interactive.create({
  Component: FD13CTAInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
