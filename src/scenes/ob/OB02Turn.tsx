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
import { EmployeeProfileCard } from "../../components/EmployeeProfileCard";
import { FilingCabinet } from "../../components/FilingCabinet";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../../theme";

const COLLAPSE_PROPS = [
  { label: "Clipboard", x: -520, y: -120 },
  { label: "Printed Forms", x: -240, y: 210 },
  { label: "Photocopies", x: 140, y: -230 },
  { label: "WhatsApp Photo", x: 420, y: -110 },
];

/**
 * Scene 2 — The Turn (0:14 - 0:20 = 180 frames)
 * Hard cut. Cabinet, clipboard & paper stacks collapse inward into the TrueTym mark,
 * which opens into the clean Employee Profile Card at centre frame (0% ring).
 */
const OB02TurnInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 0..28f: Collapse inward into TrueTym mark
  const collapse = interpolate(frame, [2, 28], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.55, 0, 0.25, 1),
  });

  // 22..52f: TrueTym center mark pulses then opens into the center Profile Card
  const markScale = interpolate(frame, [16, 32, 50], [0.6, 1.35, 0.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const markOpacity = interpolate(frame, [14, 24, 44, 56], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 42..180f: Clean Employee Profile Card opens at exact center frame (left: 690, top: 105)
  const cardOpen = spring({
    frame: frame - 42,
    fps,
    config: { damping: 16, stiffness: 135 },
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: TRUETYM_COLORS.mintBg,
        overflow: "hidden",
      }}
    >
      {/* Subtle daylight radial halo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F3FBF7 65%, #E7F7EE 100%)",
        }}
      />

      {/* Collapsing cabinet & clutter items (0..30f) */}
      {collapse < 0.99 && (
        <>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: `translate(-50%, -50%) translate(${520 * (1 - collapse)}px, ${110 * (1 - collapse)}px) scale(${1 - collapse * 0.9})`,
              opacity: 1 - collapse,
              zIndex: 20,
            }}
          >
            <FilingCabinet drawerOpenProgress={0.5} scale={0.9} />
          </div>

          {COLLAPSE_PROPS.map((item) => (
            <div
              key={item.label}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) translate(${item.x * (1 - collapse)}px, ${item.y * (1 - collapse)}px) scale(${1 - collapse * 0.9})`,
                backgroundColor: "#F3F4F6",
                border: "3px solid #6B7280",
                color: "#374151",
                borderRadius: 18,
                padding: "16px 28px",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 22,
                opacity: 1 - collapse,
                zIndex: 22,
              }}
            >
              {item.label}
            </div>
          ))}
        </>
      )}

      {/* Center TrueTym Mark */}
      {frame >= 14 && frame < 58 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "46%",
            width: 132,
            height: 132,
            borderRadius: 9999,
            backgroundColor: TRUETYM_COLORS.forest,
            border: `4px solid ${TRUETYM_COLORS.lime}`,
            boxShadow: "0 24px 60px rgba(28, 78, 57, 0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `translate(-50%, -50%) scale(${markScale})`,
            opacity: markOpacity,
            zIndex: 25,
          }}
        >
          <Img
            src={staticFile("truetym-logo-small.png")}
            style={{ width: 74, height: 74, objectFit: "contain" }}
          />
        </div>
      )}

      {/* Pre-joining Header Badge above card */}
      {frame >= 56 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 42,
            transform: "translateX(-50%)",
            backgroundColor: TRUETYM_COLORS.forest,
            color: TRUETYM_COLORS.lime,
            padding: "8px 24px",
            borderRadius: 9999,
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 18,
            boxShadow: "0 10px 26px rgba(28, 78, 57, 0.18)",
            opacity: interpolate(frame, [56, 74], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          5 DAYS BEFORE JOINING · TRUETYM ONBOARDING
        </div>
      )}

      {/* CENTER EMPLOYEE PROFILE CARD (stays locked at left: 690, top: 105!) */}
      {frame >= 42 && (
        <div
          style={{
            position: "absolute",
            left: 690,
            top: 105,
            transform: `scale(${interpolate(cardOpen, [0, 1], [0.45, 1])})`,
            opacity: interpolate(cardOpen, [0, 0.25], [0, 1], {
              extrapolateRight: "clamp",
            }),
            zIndex: 15,
          }}
        >
          <EmployeeProfileCard progress={0} />
        </div>
      )}

      <SceneCaptionPill name="OB Scene 2 caption">
        <span style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
          <Img
            src={staticFile("truetym-logo-small.png")}
            style={{ width: 34, height: 34, objectFit: "contain" }}
          />
          <span>Onboarding starts before day one</span>
        </span>
      </SceneCaptionPill>
    </div>
  );
};

export const OB02Turn = Interactive.create({
  Component: OB02TurnInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
