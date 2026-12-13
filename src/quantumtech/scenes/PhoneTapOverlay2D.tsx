import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { POP } from "../anim";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_COLORS } from "../theme";

/**
 * Beat 4 overlay: Parent notification bubble launching out when the teacher taps.
 */
export const PhoneTapOverlay2D: React.FC = () => {
  const frame = useCurrentFrame(); // Local frame in Beat 4 (0..168)
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: POP,
  });

  if (frame < 92) return null;

  const y = interpolate(pop, [0, 1], [940, 560]);
  const scale = interpolate(pop, [0, 1], [0.25, 1]);
  const opacity = interpolate(frame - 92, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 110,
        top: y,
        width: 860,
        opacity,
        scale: `${scale}`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "24px 30px",
          borderRadius: 30,
          backgroundColor: "rgba(10, 16, 24, 0.96)",
          border: `2.5px solid ${QT_COLORS.ok}`,
          boxShadow:
            "0 24px 60px rgba(0, 0, 0, 0.72), 0 0 36px rgba(47, 191, 113, 0.25)",
          display: "flex",
          alignItems: "center",
          gap: 22,
        }}
      >
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: 20,
            backgroundColor: QT_COLORS.ok,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            fontFamily: FONT_LATIN,
            fontSize: 34,
            fontWeight: 800,
            color: QT_COLORS.ink,
          }}
        >
          ✓
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 6,
            }}
          >
            <span
              style={{
                fontFamily: FONT_LATIN,
                fontSize: 21,
                fontWeight: 800,
                color: QT_COLORS.ok,
                letterSpacing: "0.06em",
              }}
            >
              PARENT WHATSAPP & APP ALERT
            </span>
            <span
              style={{
                fontFamily: FONT_LATIN,
                fontSize: 19,
                fontWeight: 600,
                color: QT_COLORS.muted,
              }}
            >
              JUST NOW
            </span>
          </div>
          <div
            style={{
              fontFamily: FONT_DEVANAGARI,
              fontSize: 28,
              fontWeight: 700,
              color: QT_COLORS.white,
              lineHeight: 1.32,
            }}
          >
            कबीर सिंह (Class 8-A) आज स्कूल में अनुपस्थित हैं • 08:15 AM
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Beat 6 backdrop: Warm classroom bokeh glow behind the 3D phone.
 */
export const TrustBokehBackdrop2D: React.FC = () => {
  const frame = useCurrentFrame();
  const orbs = [
    { x: 180, y: 660, size: 220, color: "rgba(248, 194, 13, 0.14)", speed: 0.03 },
    { x: 860, y: 760, size: 260, color: "rgba(0, 167, 215, 0.14)", speed: -0.025 },
    { x: 240, y: 1180, size: 190, color: "rgba(47, 191, 113, 0.11)", speed: 0.04 },
    { x: 820, y: 1220, size: 230, color: "rgba(248, 194, 13, 0.12)", speed: -0.035 },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {orbs.map((o, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            left: o.x - o.size / 2 + Math.sin(frame * o.speed) * 18,
            top: o.y - o.size / 2 + Math.cos(frame * o.speed) * 14,
            width: o.size,
            height: o.size,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${o.color} 0%, rgba(2,5,10,0) 72%)`,
          }}
        />
      ))}
    </div>
  );
};
