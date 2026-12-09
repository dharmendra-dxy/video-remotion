import React from "react";
import {
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../../font";
import { DayMinuteCounter } from "../../components/DayMinuteCounter";
import { FlatAvatar } from "../../components/FlatAvatar";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";

const PAYSLIP_FIELDS = [
  { label: "Gross pay", val: "₹ 72,000", rot: -1.8, enter: 10 },
  { label: "Overtime", val: "₹ 4,200", rot: 2.1, enter: 24, isOT: true },
  { label: "Reimbursements", val: "₹ 2,100", rot: -1.4, enter: 38 },
  { label: "PF · ESI · TDS", val: "− ₹ 8,900", rot: 1.6, enter: 52 },
  { label: "Net pay", val: "₹ 69,400?", rot: -2.0, enter: 66 },
];

const FD05PayslipsRedoInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isDay5 = frame >= 122;
  const employeeWalk = spring({
    frame: frame - 122,
    fps,
    config: { damping: 15, stiffness: 145 },
  });

  // Fast reverse rewind back to Day 1 (202..272)
  const rewindProg = interpolate(frame, [202, 272], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const effectiveFrame =
    frame >= 202 ? Math.max(0, 130 * (1 - rewindProg)) : frame;

  const scratched = effectiveFrame >= 76;
  const stackCount = Math.min(5, Math.floor(Math.max(0, effectiveFrame - 84) / 8));

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#1E242B",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <DayMinuteCounter
        mode="day"
        day={rewindProg > 0.7 ? 1 : isDay5 ? 5 : 4}
        nightMode
      />

      {/* Stack of finished/half-finished crooked payslips behind */}
      {Array.from({ length: stackCount }, (_, s) => (
        <div
          key={s}
          style={{
            position: "absolute",
            width: 560,
            height: 600,
            marginBottom: 40,
            borderRadius: 24,
            backgroundColor: "#D1D5DB",
            border: "3px solid #6B7280",
            transform: `translate(${(s + 1) * 14}px, ${(s + 1) * -10}px) rotate(${(s % 2 === 0 ? 1 : -1) * 2.5}deg)`,
            opacity: 0.7,
          }}
        />
      ))}

      {/* HERO CENTERED PAYSLIP (560x600 — mirrored pixel-for-pixel in Scene 11!) */}
      <div
        style={{
          position: "relative",
          width: 560,
          height: 600,
          marginBottom: 40,
          borderRadius: 24,
          backgroundColor: "#F9FAFB",
          border: "4px solid #6B7280",
          boxShadow: "0 26px 70px rgba(0,0,0,0.38)",
          padding: "28px 34px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 10,
          transform: `scale(${1 - rewindProg * 0.15}) rotate(${rewindProg * -6}deg)`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 26, color: "#374151" }}>
            PAYSLIP_MANUAL.pdf
          </span>
          <span style={{ backgroundColor: "#E5E7EB", color: "#4B5563", padding: "6px 14px", borderRadius: 8, fontFamily: "Manrope", fontWeight: 800, fontSize: 15 }}>
            1 / 200
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {PAYSLIP_FIELDS.map((f) => {
            const p = spring({
              frame: effectiveFrame - f.enter,
              fps,
              config: { damping: 14, stiffness: 165 },
            });
            return (
              <div
                key={f.label}
                style={{
                  position: "relative",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "14px 18px",
                  borderRadius: 12,
                  backgroundColor: "#FFFFFF",
                  border: "2.5px dashed #9CA3AF",
                  transform: `rotate(${f.rot}deg) scale(${interpolate(p, [0, 1], [0.85, 1])})`,
                  opacity: interpolate(p, [0, 0.2], [0, 1], { extrapolateRight: "clamp" }),
                }}
              >
                {/* Crooked tape strip */}
                <div
                  style={{
                    position: "absolute",
                    left: "44%",
                    top: -7,
                    width: 48,
                    height: 12,
                    backgroundColor: "rgba(253, 230, 138, 0.72)",
                    transform: "rotate(-3deg)",
                  }}
                />
                <span style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 20, color: "#4B5563" }}>
                  {f.label}
                </span>
                <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: "#1F2937" }}>
                  {f.isOT && scratched ? (
                    <span>
                      <span style={{ textDecoration: "line-through", color: "#DC2626", marginRight: 10 }}>
                        ₹ 4,200
                      </span>
                      <span style={{ color: "#DC2626" }}>₹ 5,400?</span>
                    </span>
                  ) : (
                    f.val
                  )}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 17, color: "#6B7280", textAlign: "center" }}>
          {effectiveFrame >= 105 ? "Saving PDF → Attaching → Sending..." : "Assembling by hand..."}
        </div>
      </div>

      {/* DAY 5: Employee walks up holding payslip with RED CIRCLE around overtime */}
      {isDay5 && rewindProg < 0.4 && (
        <div
          style={{
            position: "absolute",
            right: 110,
            top: 230,
            backgroundColor: "#FFFFFF",
            border: "4px solid #DC2626",
            borderRadius: 28,
            padding: "26px 32px",
            boxShadow: "0 24px 60px rgba(0,0,0,0.4)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            zIndex: 25,
            transform: `translateX(${interpolate(employeeWalk, [0, 1], [300, 0])}px)`,
            opacity: 1 - rewindProg * 2.5,
          }}
        >
          <FlatAvatar size={104} shirtColor="#6B7280" status="neutral" />
          <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: "#1F2937" }}>
            &ldquo;My overtime is wrong!&rdquo;
          </div>
          <div
            style={{
              border: "4px solid #DC2626",
              borderRadius: 9999,
              padding: "8px 22px",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 22,
              color: "#DC2626",
            }}
          >
            OT: ₹ 5,400 ✕
          </div>
        </div>
      )}

      {/* Rewind flash badge */}
      {rewindProg > 0.05 && (
        <div
          style={{
            position: "absolute",
            top: 120,
            backgroundColor: "#DC2626",
            color: "#FFFFFF",
            padding: "12px 32px",
            borderRadius: 9999,
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 26,
            zIndex: 35,
          }}
        >
          ◀◀ REWIND TO DAY 1
        </div>
      )}

      <SceneCaptionPill name="FD Scene 5 caption" variant="grey">
        200 payslips, one at a time → One error = start again
      </SceneCaptionPill>
    </div>
  );
};

export const FD05PayslipsRedo = Interactive.create({
  Component: FD05PayslipsRedoInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
