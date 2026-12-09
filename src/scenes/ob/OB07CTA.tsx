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
import { ArjunAvatar } from "../../components/ArjunAvatar";
import { EmployeeProfileCard } from "../../components/EmployeeProfileCard";
import { FilingCabinet } from "../../components/FilingCabinet";
import { FlatAvatar } from "../../components/FlatAvatar";
import { TRUETYM_COLORS } from "../../theme";

/**
 * Scene 7 — CTA (1:20 - 1:30 = 300 frames)
 * 0..34f: Empty grey filing cabinet reappears briefly & dissolves.
 * 32..118f: Completed profile card multiplies into a neat wall of cards, then collapses into TrueTym logo.
 * 118..300f: Series End Card ("Onboarding in minutes." · truetym.com · Start free).
 */
const OB07CTAInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..36f): Empty cabinet reappears & dissolves
  const cabOpacity = interpolate(frame, [0, 8, 22, 36], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cabScale = interpolate(frame, [0, 36], [1.05, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Phase 2 (32..118f): Completed card zooms out into wall of completed cards -> collapses into logo
  const wallZoom = interpolate(frame, [34, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const wallCollapse = interpolate(frame, [88, 124], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.55, 0, 0.25, 1),
  });
  const showWall = frame >= 30 && frame < 126;

  // Phase 3 (118..300f): Series End Card Lockup (identical bookend to OE9CTA & FD13CTA)
  const bgFade = interpolate(frame, [94, 122], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fullLogoReveal = spring({
    frame: frame - 122,
    fps,
    config: { damping: 16, stiffness: 125 },
  });
  const taglinePop = spring({
    frame: frame - 140,
    fps,
    config: { damping: 17, stiffness: 125 },
  });
  const ctaPop = spring({
    frame: frame - 156,
    fps,
    config: { damping: 15, stiffness: 140 },
  });
  const buttonPulse = 1 + Math.sin(Math.max(0, frame - 180) * 0.14) * 0.025;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: TRUETYM_COLORS.mintBg,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Forest End-Card Backdrop fading in smoothly as wall collapses */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 45%, #236147 0%, #1C4E39 52%, #123526 100%)",
          opacity: bgFade,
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
          opacity: bgFade,
        }}
      />

      {/* PHASE 1: Empty Filing Cabinet dissolving */}
      {frame < 38 && (
        <div
          style={{
            position: "absolute",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            opacity: cabOpacity,
            transform: `scale(${cabScale})`,
            zIndex: 15,
          }}
        >
          <FilingCabinet drawerOpenProgress={0.15} scale={1.1} />
          <div
            style={{
              backgroundColor: "#374151",
              color: "#F9FAFB",
              padding: "8px 22px",
              borderRadius: 9999,
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 20,
            }}
          >
            Empty Cabinet · No Paperwork
          </div>
        </div>
      )}

      {/* PHASE 2: Completed card multiplying into a neat wall of cards -> collapsing to center */}
      {showWall && (
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${interpolate(wallZoom, [0, 1], [0.9, 0.28]) * (1 - wallCollapse * 0.92)})`,
            opacity: 1 - wallCollapse,
            zIndex: 12,
          }}
        >
          {wallZoom > 0.05 && (
            <div
              style={{
                position: "absolute",
                width: 4900,
                height: 2450,
                display: "grid",
                gridTemplateColumns: "repeat(7, 620px)",
                gap: 64,
                alignItems: "center",
                justifyItems: "center",
                opacity: interpolate(wallZoom, [0.05, 0.45], [0, 1], {
                  extrapolateRight: "clamp",
                }),
              }}
            >
              {Array.from({ length: 21 }, (_, idx) => {
                const isCenter = idx === 10;
                if (isCenter) return <div key={idx} style={{ width: 540, height: 730 }} />;
                return (
                  <div
                    key={idx}
                    style={{
                      width: 540,
                      height: 730,
                      borderRadius: 34,
                      backgroundColor: TRUETYM_COLORS.forest,
                      border: `4px solid ${TRUETYM_COLORS.lime}`,
                      padding: "32px 28px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: "#FFFFFF" }}>
                        #TT-{108 + idx}
                      </span>
                      <span style={{ backgroundColor: TRUETYM_COLORS.lime, color: TRUETYM_COLORS.forestDeep, padding: "6px 14px", borderRadius: 9999, fontFamily: "Manrope", fontWeight: 800, fontSize: 16 }}>
                        100% READY
                      </span>
                    </div>
                    <FlatAvatar
                      size={128}
                      shirtColor={idx % 2 === 0 ? "#19A16F" : "#0F766E"}
                      status="green"
                      badge="check"
                    />
                    <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 28, color: TRUETYM_COLORS.lime }}>
                      Onboarded Before Day 1 ✓
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Center Arjun Ready Card */}
          <EmployeeProfileCard
            progress={100}
            basicDone
            employmentDone
            govIdsDone
            bankDone
            shiftChip
            leaveChip
            flipProgress={1}
          />
        </div>
      )}

      {/* PHASE 3: Series End Card Lockup */}
      {frame >= 118 && (
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            zIndex: 20,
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
            name="OB End tagline"
            style={{
              fontFamily: "Manrope",
              fontSize: 64,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#FFFFFF",
              textAlign: "center",
              translate: interpolate(
                frame,
                [140, 160],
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
            Onboarding in minutes.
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
      )}

      {/* Subtle corner Arjun avatar callback */}
      {frame >= 156 && (
        <div
          style={{
            position: "absolute",
            right: 54,
            bottom: 44,
            opacity: interpolate(ctaPop, [0, 0.5], [0, 0.9], { extrapolateRight: "clamp" }),
            zIndex: 20,
          }}
        >
          <ArjunAvatar size={74} status="green" mood="happy" badge="check" />
        </div>
      )}
    </div>
  );
};

export const OB07CTA = Interactive.create({
  Component: OB07CTAInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
