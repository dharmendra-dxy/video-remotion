import React from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ENTER, POP } from "../anim";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_BLUE_COLORS, QT_COLORS, SAFE_ZONE } from "../theme";
import type { QuantumThemeVariant } from "../types";

export const LogoOutro: React.FC<{
  readonly brandName: string;
  readonly platformTag: string;
  readonly tagline?: string;
  readonly variant?: QuantumThemeVariant;
  readonly showSchoolBadge?: boolean;
}> = ({
  brandName,
  platformTag,
  tagline = "अपने स्कूल को कागज़ से आज़ाद कीजिए",
  variant = "dark",
  showSchoolBadge = false,
}) => {
  const frame = useCurrentFrame(); // Local frame inside Outro beat
  const { fps, durationInFrames } = useVideoConfig();
  const isWhiteBlue = variant === "whiteBlue";

  const logoPop = spring({ frame, fps, config: POP });
  const textEnter = spring({ frame: Math.max(0, frame - 8), fps, config: ENTER });
  const ctaPop = spring({ frame: Math.max(0, frame - 18), fps, config: POP });

  // Pulsing CTA chip
  const pulse = 1 + Math.sin(frame * 0.22) * 0.035;

  // Hold clean lockup until final 12 frames, then ease subtly for clean loop
  const fadeStart = Math.max(24, durationInFrames - 12);
  const loopDim = interpolate(frame, [fadeStart, durationInFrames], [0, 0.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: isWhiteBlue ? QT_BLUE_COLORS.bg : QT_COLORS.bg,
        backgroundImage: isWhiteBlue
          ? "radial-gradient(circle at 50% 40%, #EFF6FF 0%, #FFFFFF 52%, #DBEAFE 100%)"
          : "radial-gradient(circle at 50% 42%, rgba(0, 167, 215, 0.2) 0%, rgba(248, 194, 13, 0.1) 36%, #02050A 78%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: SAFE_ZONE.top,
        paddingBottom: SAFE_ZONE.bottom - 100,
        paddingLeft: SAFE_ZONE.left,
        paddingRight: SAFE_ZONE.right,
      }}
    >
      {/* Optional School Building / Small-Town Pride Pill (Reel 4) */}
      {showSchoolBadge && (
        <div
          style={{
            marginBottom: 24,
            padding: "10px 26px",
            borderRadius: 999,
            backgroundColor: QT_BLUE_COLORS.bgSoftBlue,
            border: `2px solid ${QT_BLUE_COLORS.brand}`,
            fontFamily: FONT_DEVANAGARI,
            fontSize: 25,
            fontWeight: 800,
            color: QT_BLUE_COLORS.brandDeep,
            opacity: textEnter,
          }}
        >
          🏫 छोटा बजट • बड़ा सिस्टम • हर शहर का स्कूल
        </div>
      )}

      {/* Quantum Tech Digital Official Logo */}
      <div
        style={{
          scale: `${interpolate(logoPop, [0, 1], [0.4, 1])}`,
          opacity: interpolate(frame, [0, 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          marginBottom: 38,
        }}
      >
        <div
          style={{
            width: 212,
            height: 212,
            borderRadius: 48,
            overflow: "hidden",
            border: isWhiteBlue
              ? `4px solid ${QT_BLUE_COLORS.brand}`
              : `3.5px solid ${QT_COLORS.accent}`,
            boxShadow: isWhiteBlue
              ? "0 24px 64px rgba(29, 78, 216, 0.28), 0 0 36px rgba(2, 132, 199, 0.2)"
              : "0 24px 68px rgba(0, 167, 215, 0.34), 0 0 36px rgba(248, 194, 13, 0.2)",
            backgroundColor: "#06113D",
          }}
        >
          <Img
            src={staticFile("logo/quantumtechdigital_logo.jpeg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
      </div>

      {/* Brand Wordmark */}
      <div
        style={{
          textAlign: "center",
          opacity: textEnter,
          translate: `0px ${interpolate(textEnter, [0, 1], [28, 0])}px`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_LATIN,
            fontSize: 66,
            fontWeight: 800,
            color: isWhiteBlue ? QT_BLUE_COLORS.brandDeep : QT_COLORS.white,
            letterSpacing: "-0.02em",
            lineHeight: 1.08,
          }}
        >
          {brandName}
        </div>

        <div
          style={{
            marginTop: 12,
            fontFamily: FONT_LATIN,
            fontSize: 28,
            fontWeight: 700,
            color: isWhiteBlue ? QT_BLUE_COLORS.brandBright : QT_COLORS.accent,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {platformTag}
        </div>

        <div
          style={{
            marginTop: 34,
            fontFamily: FONT_DEVANAGARI,
            fontSize: 44,
            fontWeight: 800,
            color: isWhiteBlue ? QT_BLUE_COLORS.ink : QT_COLORS.paper,
            lineHeight: 1.28,
            maxWidth: 820,
          }}
        >
          {tagline}
        </div>
      </div>

      {/* Pulsing CTA Chip */}
      <div
        style={{
          marginTop: 48,
          opacity: interpolate(Math.max(0, frame - 18), [0, 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: `${interpolate(ctaPop, [0, 1], [0.6, 1]) * pulse}`,
          padding: "24px 52px",
          borderRadius: 999,
          backgroundColor: isWhiteBlue ? QT_BLUE_COLORS.brand : QT_COLORS.brand,
          boxShadow: isWhiteBlue
            ? "0 18px 46px rgba(29, 78, 216, 0.34)"
            : "0 18px 46px rgba(248, 194, 13, 0.36)",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <span
          style={{
            fontFamily: FONT_DEVANAGARI,
            fontSize: 34,
            fontWeight: 800,
            color: isWhiteBlue ? QT_BLUE_COLORS.white : QT_COLORS.ink,
          }}
        >
          डेमो मुफ़्त है • लिंक नीचे
        </span>
      </div>

      {/* Seamless loop end-dim */}
      {loopDim > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: isWhiteBlue ? QT_BLUE_COLORS.bgProblem : "#14100C",
            opacity: loopDim,
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};
