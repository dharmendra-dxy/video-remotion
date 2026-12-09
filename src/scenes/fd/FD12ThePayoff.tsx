import React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import "../../font";
import { PriyaDeskStage } from "../../components/PriyaDeskStage";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../../theme";

const FD12ThePayoffInner: React.FC = () => {
  const frame = useCurrentFrame();

  // Right panel: Priya closes laptop (46..68) and walks out of frame (72..155) in daylight!
  const laptopClosed = frame >= 48;
  const walkX = interpolate(frame, [72, 154], [0, 460], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        overflow: "hidden",
      }}
    >
      {/* LEFT HALF: Act 1 Desk (Grey, DAY 5, unfinished, 11 PM lamp) */}
      <div
        style={{
          position: "relative",
          backgroundColor: "#1E242B",
          borderRight: "4px solid #374151",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 44,
            left: 52,
            backgroundColor: "#2B313A",
            border: "3px solid #DC2626",
            borderRadius: 18,
            padding: "10px 24px",
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 28,
            color: "#DC2626",
            zIndex: 20,
          }}
        >
          DAY 5 / 5 · 11:00 PM
        </div>

        <div style={{ transform: "scale(0.76)" }}>
          <PriyaDeskStage act={1} mood="stressed" nightLamp />
        </div>
      </div>

      {/* RIGHT HALF: Act 2 Desk (Daylight, 00:30, Done — Priya closes laptop & leaves!) */}
      <div
        style={{
          position: "relative",
          backgroundColor: TRUETYM_COLORS.mintBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 44,
            right: 52,
            backgroundColor: TRUETYM_COLORS.forest,
            border: `3px solid ${TRUETYM_COLORS.lime}`,
            borderRadius: 18,
            padding: "10px 26px",
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 28,
            color: TRUETYM_COLORS.lime,
            zIndex: 20,
          }}
        >
          00:30 min · DONE ✓
        </div>

        <div style={{ transform: "scale(0.76)" }}>
          <PriyaDeskStage
            act={2}
            mood="happy"
            laptopClosed={laptopClosed}
            priyaWalkOffset={walkX}
          />
        </div>
      </div>

      <SceneCaptionPill name="FD Scene 12 caption">
        5 days → 30 minutes · Full calculation history
      </SceneCaptionPill>
    </div>
  );
};

export const FD12ThePayoff = Interactive.create({
  Component: FD12ThePayoffInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
