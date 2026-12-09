import React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../../font";
import { PriyaDeskStage } from "../../components/PriyaDeskStage";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";

const FD01HookInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 0..34: Clean calendar month; 32..78: final 5 days (26-30) circle in red
  const circleProg = interpolate(frame, [30, 76], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 66..122: Frame desaturates & camera pushes into the final 5 days
  const desaturate = interpolate(frame, [64, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoomIn = interpolate(frame, [78, 122], [1, 2.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.55, 0, 0.25, 1),
  });

  // 116..172: Land on Priya at desk buried in paper ("It looks like this.")
  const deskReveal = interpolate(frame, [114, 134], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const paperPile = spring({
    frame: frame - 126,
    fps,
    config: { damping: 15, stiffness: 145 },
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: desaturate > 0.5 ? "#E5E7EB" : "#F8FAFC",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Calendar Month (0..170f) */}
      {deskReveal < 0.98 && (
        <div
          style={{
            width: 1120,
            backgroundColor: "#FFFFFF",
            borderRadius: 32,
            border: "3px solid #CBD5E1",
            boxShadow: "0 24px 64px rgba(15, 23, 42, 0.12)",
            padding: "32px 38px",
            filter: `grayscale(${desaturate * 0.85})`,
            transform: `scale(${zoomIn}) translate(${interpolate(zoomIn, [1, 2.8], [0, -180])}px, ${interpolate(zoomIn, [1, 2.8], [0, -210])}px)`,
            opacity: 1 - deskReveal,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 32, color: "#1E293B" }}>
              Monthly Payroll Calendar
            </span>
            <span style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 20, color: "#64748B" }}>
              30 Days
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 12 }}>
            {Array.from({ length: 30 }, (_, idx) => {
              const day = idx + 1;
              const isLastFive = day >= 26;
              const circled = isLastFive && circleProg > (day - 26) * 0.18;
              return (
                <div
                  key={day}
                  style={{
                    position: "relative",
                    height: 92,
                    borderRadius: 16,
                    backgroundColor: circled ? "#FEE2E2" : "#F8FAFC",
                    border: circled ? "3.5px solid #DC2626" : "2px solid #E2E8F0",
                    padding: 12,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: circled ? "#B91C1C" : "#334155" }}>
                    {day}
                  </span>
                  {circled && (
                    <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 13, color: "#DC2626" }}>
                      PAYROLL!
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Priya at desk buried under papers (152..240f) */}
      {deskReveal > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#E5E7EB",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: deskReveal,
          }}
        >
          <PriyaDeskStage act={1} mood="stressed">
            {/* Stacks of grey paper piling around Priya */}
            {[
              { left: 155, top: 265, w: 220, h: 185, rot: -8 },
              { left: 810, top: 255, w: 230, h: 195, rot: 7 },
              { left: 320, top: 320, w: 170, h: 130, rot: -4 },
            ].map((st, idx) => (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  left: st.left,
                  top: st.top,
                  width: st.w,
                  height: st.h,
                  borderRadius: 12,
                  backgroundColor: "#F9FAFB",
                  border: "3px solid #9CA3AF",
                  boxShadow: "0 14px 28px rgba(0,0,0,0.14)",
                  padding: 16,
                  transform: `translateY(${interpolate(paperPile, [0, 1], [-180, 0])}px) rotate(${st.rot}deg)`,
                }}
              >
                {[0, 1, 2, 3].map((ln) => (
                  <div
                    key={ln}
                    style={{
                      height: 12,
                      borderRadius: 4,
                      backgroundColor: ln === 0 ? "#DC2626" : "#D1D5DB",
                      width: ln === 0 ? "65%" : "90%",
                      marginBottom: 12,
                    }}
                  />
                ))}
              </div>
            ))}
          </PriyaDeskStage>
        </div>
      )}

      <SceneCaptionPill name="FD Scene 1 caption" variant="grey">
        The last week of every month
      </SceneCaptionPill>
    </div>
  );
};

export const FD01Hook = Interactive.create({
  Component: FD01HookInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
