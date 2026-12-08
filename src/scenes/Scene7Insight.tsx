import React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../font";
import { SceneCaptionPill } from "../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../theme";

const Scene7InsightInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tile1 = spring({ frame: frame - 8, fps, config: { damping: 16, stiffness: 130 } });
  const tile2 = spring({ frame: frame - 22, fps, config: { damping: 16, stiffness: 130 } });
  const tile3 = spring({ frame: frame - 36, fps, config: { damping: 16, stiffness: 130 } });

  // Count-ups
  const lineDraw = interpolate(frame, [24, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const labourCostVal = interpolate(frame, [20, 120], [0, 14.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const donutPct = interpolate(frame, [34, 130], [0, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const presentCount = Math.round(
    interpolate(frame, [44, 140], [0, 142], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }),
  );

  // Donut geometry
  const r = 92;
  const circ = 2 * Math.PI * r;
  const strokeOffset = circ * (1 - donutPct / 100);

  // Subtle live pulse dot for "Present today 142/150"
  const pulseScale = 1 + Math.sin(frame * 0.25) * 0.22;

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
      {/* 3 Bold High-Contrast Dashboard Tiles (readable at thumbnail size) */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 490px)",
          gap: 40,
          marginBottom: 70,
        }}
      >
        {/* TILE 1: Labour Cost Line Chart */}
        <div
          style={{
            height: 620,
            borderRadius: 36,
            backgroundColor: "#FFFFFF",
            border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
            boxShadow: "0 24px 64px rgba(28, 78, 57, 0.11)",
            padding: "40px 38px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `translateY(${interpolate(tile1, [0, 1], [60, 0])}px) scale(${interpolate(tile1, [0, 1], [0.9, 1])})`,
            opacity: interpolate(tile1, [0, 0.3], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 28,
                color: TRUETYM_COLORS.mutedInk,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Labour Cost
            </div>
            <div
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 78,
                color: TRUETYM_COLORS.forest,
                letterSpacing: "-0.04em",
                marginTop: 8,
              }}
            >
              ₹{labourCostVal.toFixed(1)}L
            </div>
            <div
              style={{
                display: "inline-block",
                marginTop: 10,
                backgroundColor: "#DCFCE7",
                color: TRUETYM_COLORS.forest,
                padding: "8px 18px",
                borderRadius: 9999,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 22,
              }}
            >
              ↗ +12.4% efficiency
            </div>
          </div>

          {/* Rising Line Chart */}
          <svg width="414" height="230" viewBox="0 0 414 230">
            <defs>
              <linearGradient id="costArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={TRUETYM_COLORS.emerald} stopOpacity="0.32" />
                <stop offset="100%" stopColor={TRUETYM_COLORS.emerald} stopOpacity="0.0" />
              </linearGradient>
            </defs>
            <line x1="0" y1="60" x2="414" y2="60" stroke="#E2F2E9" strokeWidth="2" />
            <line x1="0" y1="130" x2="414" y2="130" stroke="#E2F2E9" strokeWidth="2" />
            <line x1="0" y1="200" x2="414" y2="200" stroke="#E2F2E9" strokeWidth="2" />
            <path
              d="M 16 196 C 90 185, 130 142, 200 128 C 270 114, 320 62, 396 34 L 396 210 L 16 210 Z"
              fill="url(#costArea)"
              opacity={lineDraw}
            />
            <path
              d="M 16 196 C 90 185, 130 142, 200 128 C 270 114, 320 62, 396 34"
              fill="none"
              stroke={TRUETYM_COLORS.emerald}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray="520"
              strokeDashoffset={520 * (1 - lineDraw)}
            />
            {lineDraw > 0.92 && (
              <circle
                cx="396"
                cy="34"
                r="13"
                fill={TRUETYM_COLORS.lime}
                stroke={TRUETYM_COLORS.forest}
                strokeWidth="5"
              />
            )}
          </svg>
        </div>

        {/* TILE 2: Overtime Donut */}
        <div
          style={{
            height: 620,
            borderRadius: 36,
            backgroundColor: "#FFFFFF",
            border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
            boxShadow: "0 24px 64px rgba(28, 78, 57, 0.11)",
            padding: "40px 38px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            transform: `translateY(${interpolate(tile2, [0, 1], [60, 0])}px) scale(${interpolate(tile2, [0, 1], [0.9, 1])})`,
            opacity: interpolate(tile2, [0, 0.3], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div style={{ width: "100%" }}>
            <div
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 28,
                color: TRUETYM_COLORS.mutedInk,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Overtime Share
            </div>
            <div
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 34,
                color: TRUETYM_COLORS.forest,
                marginTop: 6,
              }}
            >
              Under Weekly Cap
            </div>
          </div>

          <div
            style={{
              position: "relative",
              width: 260,
              height: 260,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="260" height="260" viewBox="0 0 240 240">
              <circle
                cx="120"
                cy="120"
                r={r}
                fill="none"
                stroke={TRUETYM_COLORS.mintSurface}
                strokeWidth="32"
              />
              <circle
                cx="120"
                cy="120"
                r={r}
                fill="none"
                stroke={TRUETYM_COLORS.emerald}
                strokeWidth="32"
                strokeDasharray={circ}
                strokeDashoffset={strokeOffset}
                strokeLinecap="round"
                transform="rotate(-90 120 120)"
              />
            </svg>
            <div
              style={{
                position: "absolute",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 64,
                  color: TRUETYM_COLORS.forest,
                  lineHeight: 1,
                }}
              >
                {Math.round(donutPct)}%
              </div>
              <div
                style={{
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  fontSize: 20,
                  color: TRUETYM_COLORS.mutedInk,
                  marginTop: 6,
                }}
              >
                42 hrs total
              </div>
            </div>
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              padding: "16px 22px",
              borderRadius: 18,
              backgroundColor: TRUETYM_COLORS.mintBg,
              fontFamily: "Manrope",
              fontWeight: 700,
              fontSize: 22,
              color: TRUETYM_COLORS.forest,
            }}
          >
            <span>Regular 82%</span>
            <span style={{ color: TRUETYM_COLORS.emerald }}>OT 18%</span>
          </div>
        </div>

        {/* TILE 3: Live "Present today 142/150" counter (Deep Forest Hero Tile) */}
        <div
          style={{
            height: 620,
            borderRadius: 36,
            backgroundColor: TRUETYM_COLORS.forest,
            border: `4px solid ${TRUETYM_COLORS.lime}`,
            boxShadow: "0 28px 70px rgba(28, 78, 57, 0.28)",
            padding: "40px 38px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `translateY(${interpolate(tile3, [0, 1], [60, 0])}px) scale(${interpolate(tile3, [0, 1], [0.9, 1])})`,
            opacity: interpolate(tile3, [0, 0.3], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: 9999,
                backgroundColor: TRUETYM_COLORS.lime,
                transform: `scale(${pulseScale})`,
                boxShadow: "0 0 18px rgba(141, 227, 43, 0.9)",
              }}
            />
            <span
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 28,
                color: TRUETYM_COLORS.lime,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Present Today
            </span>
          </div>

          <div>
            <div
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 108,
                color: "#FFFFFF",
                letterSpacing: "-0.04em",
                lineHeight: 1,
              }}
            >
              {presentCount}
              <span
                style={{
                  fontSize: 56,
                  color: "rgba(255,255,255,0.55)",
                  fontWeight: 700,
                }}
              >
                /150
              </span>
            </div>
            <div
              style={{
                fontFamily: "Manrope",
                fontWeight: 700,
                fontSize: 24,
                color: "rgba(255,255,255,0.82)",
                marginTop: 14,
              }}
            >
              94.6% Active on-site &amp; shift
            </div>
          </div>

          {/* Bold attendance bar */}
          <div>
            <div
              style={{
                height: 28,
                borderRadius: 9999,
                backgroundColor: "rgba(255,255,255,0.14)",
                overflow: "hidden",
                padding: 4,
              }}
            >
              <div
                style={{
                  width: `${(presentCount / 150) * 100}%`,
                  height: "100%",
                  borderRadius: 9999,
                  backgroundColor: TRUETYM_COLORS.lime,
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 14,
                fontFamily: "Manrope",
                fontWeight: 700,
                fontSize: 20,
                color: "rgba(255,255,255,0.75)",
              }}
            >
              <span>5 On Leave</span>
              <span>3 Off Shift</span>
            </div>
          </div>
        </div>
      </div>

      {/* On-screen text */}
      <SceneCaptionPill name="Scene 7 caption">
        Live workforce analytics
      </SceneCaptionPill>
    </div>
  );
};

export const Scene7Insight = Interactive.create({
  Component: Scene7InsightInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
