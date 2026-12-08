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
import "../font";
import { TRUETYM_COLORS } from "../theme";

const ORBIT_WORDS = [
  "Attendance",
  "Shifts",
  "Leave",
  "Payroll",
  "Insights",
];

const Scene8CTAInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..40): Three insight tiles collapse into the center logo mark
  const collapseProg = interpolate(frame, [0, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.55, 0, 0.25, 1),
  });

  // Phase 2 (26..108): Feature words orbit the mark once, then fade
  const orbitAngleOffset = interpolate(frame, [26, 108], [0, Math.PI * 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.35, 0, 0.25, 1),
  });
  const orbitOpacity = interpolate(
    frame,
    [24, 38, 92, 112],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const orbitRadius = interpolate(frame, [24, 42, 94, 112], [260, 370, 370, 180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 3 (100..308): End card lockup (logo + tagline + URL · [ Start free ])
  const logoPop = spring({
    frame: frame - 20,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const fullLogoReveal = spring({
    frame: frame - 98,
    fps,
    config: { damping: 16, stiffness: 125 },
  });
  const taglinePop = spring({
    frame: frame - 112,
    fps,
    config: { damping: 17, stiffness: 125 },
  });
  const ctaPop = spring({
    frame: frame - 126,
    fps,
    config: { damping: 15, stiffness: 140 },
  });

  const buttonPulse = 1 + Math.sin(Math.max(0, frame - 148) * 0.14) * 0.025;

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
      {/* Clean deep forest-green gradient + subtle emerald halo */}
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
          opacity: interpolate(frame, [20, 70], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      {/* Collapsing 3 tiles from Scene 7 (0..36f) */}
      {collapseProg < 0.99 &&
        [
          { label: "Labour Cost", startX: -520 },
          { label: "Overtime", startX: 0 },
          { label: "142/150", startX: 520 },
        ].map((t, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              width: 340,
              height: 400,
              borderRadius: 30,
              backgroundColor: idx === 2 ? TRUETYM_COLORS.forest : "#FFFFFF",
              border: `3px solid ${TRUETYM_COLORS.lime}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 32,
              color: idx === 2 ? "#FFFFFF" : TRUETYM_COLORS.forest,
              transform: `translateX(${interpolate(collapseProg, [0, 1], [t.startX, 0])}px) scale(${interpolate(collapseProg, [0, 0.85, 1], [1, 0.45, 0])})`,
              opacity: interpolate(collapseProg, [0.7, 1], [1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {t.label}
          </div>
        ))}

      {/* Orbiting Feature Words around the Mark (32..138f) */}
      {orbitOpacity > 0.01 &&
        ORBIT_WORDS.map((word, idx) => {
          const baseAngle = (idx / ORBIT_WORDS.length) * Math.PI * 2 - Math.PI / 2;
          const angle = baseAngle + orbitAngleOffset;
          const ox = Math.cos(angle) * orbitRadius;
          const oy = Math.sin(angle) * (orbitRadius * 0.62);
          return (
            <div
              key={word}
              style={{
                position: "absolute",
                padding: "14px 32px",
                borderRadius: 9999,
                backgroundColor: "rgba(255,255,255,0.12)",
                border: "2px solid rgba(141, 227, 43, 0.55)",
                color: "#FFFFFF",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 28,
                backdropFilter: "blur(6px)",
                transform: `translate(${ox}px, ${oy}px)`,
                opacity: orbitOpacity,
              }}
            >
              {word}
            </div>
          );
        })}

      {/* Center Small Mark during orbit (26..126f) */}
      {fullLogoReveal < 0.85 && (
        <div
          style={{
            position: "absolute",
            width: 176,
            height: 176,
            borderRadius: 9999,
            backgroundColor: "rgba(255,255,255,0.08)",
            border: `3px solid ${TRUETYM_COLORS.lime}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${interpolate(logoPop, [0, 1], [0.3, 1]) * interpolate(fullLogoReveal, [0, 0.85], [1, 0.6])})`,
            opacity:
              interpolate(logoPop, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }) *
              interpolate(fullLogoReveal, [0.3, 0.85], [1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
          }}
        >
          <Img
            src={staticFile("truetym-logo-small.png")}
            style={{ width: 110, height: 112, objectFit: "contain" }}
          />
        </div>
      )}

      {/* Clean End Card Lockup */}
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
        {/* Official TrueTym Logo (lime + white, crisp on #1C4E39) */}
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

        {/* Tagline: Every hour accounted for. */}
        <Interactive.Div
          name="End tagline"
          style={{
            fontFamily: "Manrope",
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "#FFFFFF",
            textAlign: "center",
            translate: interpolate(
              frame,
              [112, 132],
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

        {/* URL · [ Start free ] */}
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

          <span
            style={{
              fontFamily: "Manrope",
              fontSize: 42,
              fontWeight: 800,
              color: TRUETYM_COLORS.lime,
            }}
          >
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

export const Scene8CTA = Interactive.create({
  Component: Scene8CTAInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
