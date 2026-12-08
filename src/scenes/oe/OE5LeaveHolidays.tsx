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
import { FlatAvatar } from "../../components/FlatAvatar";
import { MayaAvatar } from "../../components/MayaAvatar";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TimelineSpine } from "../../components/TimelineSpine";
import { TRUETYM_COLORS } from "../../theme";

const OE5LeaveHolidaysInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftEnter = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });
  const rightEnter = spring({ frame: frame - 12, fps, config: { damping: 16, stiffness: 130 } });

  // 3 Balance Rings count up (0..68f)
  const ringProg = interpolate(frame, [8, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Thumb picks 2 dates (Oct 14, Oct 15) around frame 74..104
  const date1Picked = frame >= 76;
  const date2Picked = frame >= 92;

  // Request card flies up the timeline spine to manager avatar (106..146)
  const reqFly = interpolate(frame, [106, 144], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const managerApproved = frame >= 152;

  // Two days fill on team calendar (162..196)
  const calFill = spring({
    frame: frame - 162,
    fps,
    config: { damping: 14, stiffness: 155 },
  });

  // National holiday slides in onto Oct 15 (208..244) -> deducted days drops 2 -> 1!
  const holidaySlide = spring({
    frame: frame - 208,
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const holidayApplied = frame >= 242;
  const counterBounce = spring({
    frame: frame - 242,
    fps,
    config: { damping: 11, stiffness: 210 },
  });

  const rings = [
    { label: "Casual", max: 12, val: 8, color: TRUETYM_COLORS.emerald },
    { label: "Sick", max: 10, val: 6, color: "#22C58B" },
    { label: "Earned", max: 18, val: 12, color: TRUETYM_COLORS.forest },
  ];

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
      <TimelineSpine activeNode="leave" />

      {/* Manager Avatar perched near top of timeline spine */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 98,
          transform: "translateX(-50%)",
          zIndex: 18,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 9999,
            padding: 6,
            border: `3px solid ${
              managerApproved
                ? TRUETYM_COLORS.emerald
                : TRUETYM_COLORS.mintBorder
            }`,
            boxShadow: "0 14px 30px rgba(28, 78, 57, 0.16)",
          }}
        >
          <FlatAvatar
            size={84}
            shirtColor="#1C4E39"
            hairColor="#123526"
            status={managerApproved ? "green" : "neutral"}
            badge={managerApproved ? "check" : "none"}
          />
        </div>
        <div
          style={{
            marginTop: 6,
            backgroundColor: managerApproved ? TRUETYM_COLORS.forest : "#FFFFFF",
            color: managerApproved ? TRUETYM_COLORS.lime : TRUETYM_COLORS.forest,
            border: `2px solid ${TRUETYM_COLORS.emerald}`,
            padding: "4px 14px",
            borderRadius: 9999,
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 15,
          }}
        >
          {managerApproved ? "Approved ✓" : "Manager"}
        </div>
      </div>

      {/* Request card flying up the timeline */}
      {frame >= 104 && frame < 176 && (
        <div
          style={{
            position: "absolute",
            left: interpolate(reqFly, [0, 1], [340, 825]),
            top: interpolate(reqFly, [0, 1], [590, 215]),
            width: 270,
            padding: "14px 20px",
            borderRadius: 20,
            backgroundColor: managerApproved ? "#DCFCE7" : "#FFFFFF",
            border: `3px solid ${TRUETYM_COLORS.emerald}`,
            boxShadow: "0 18px 40px rgba(28, 78, 57, 0.22)",
            zIndex: 25,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: interpolate(frame, [154, 174], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 18, color: TRUETYM_COLORS.forest }}>
              Maya · Leave
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: TRUETYM_COLORS.mutedInk }}>
              Oct 14–15 (2d)
            </div>
          </div>
          <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.emerald }}>
            {managerApproved ? "✓" : "↑"}
          </span>
        </div>
      )}

      {/* LEFT: Maya's Phone (3 balance rings + 2-date picker) */}
      <div
        style={{
          position: "absolute",
          left: 105,
          top: 120,
          width: 470,
          height: 695,
          borderRadius: 48,
          backgroundColor: "#FFFFFF",
          border: `9px solid ${TRUETYM_COLORS.forest}`,
          boxShadow: "0 26px 70px rgba(28, 78, 57, 0.16)",
          padding: "26px 24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transform: `translateX(${interpolate(leftEnter, [0, 1], [-80, 0])}px)`,
          opacity: interpolate(leftEnter, [0, 0.3], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <MayaAvatar size={56} status="green" badge="check" />
          <div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.forest }}>
              Maya · Leave Balances
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 15, color: TRUETYM_COLORS.mutedInk }}>
              Tap dates to apply
            </div>
          </div>
        </div>

        {/* 3 Balance Rings: Casual 8 · Sick 6 · Earned 12 */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          {rings.map((rg) => {
            const r = 38;
            const c = 2 * Math.PI * r;
            const frac = (rg.val / rg.max) * ringProg;
            const currentNum = Math.round(rg.val * ringProg);
            return (
              <div
                key={rg.label}
                style={{
                  borderRadius: 20,
                  backgroundColor: TRUETYM_COLORS.mintBg,
                  border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
                  padding: "14px 8px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div style={{ position: "relative", width: 92, height: 92, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="92" height="92" viewBox="0 0 92 92">
                    <circle cx="46" cy="46" r={r} fill="none" stroke="#DCEEE3" strokeWidth="10" />
                    <circle
                      cx="46"
                      cy="46"
                      r={r}
                      fill="none"
                      stroke={rg.color}
                      strokeWidth="10"
                      strokeDasharray={c}
                      strokeDashoffset={c * (1 - frac)}
                      strokeLinecap="round"
                      transform="rotate(-90 46 46)"
                    />
                  </svg>
                  <span style={{ position: "absolute", fontFamily: "Manrope", fontWeight: 800, fontSize: 26, color: TRUETYM_COLORS.forest }}>
                    {currentNum}
                  </span>
                </div>
                <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 16, color: TRUETYM_COLORS.forest, marginTop: 6 }}>
                  {rg.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Mini Calendar inside phone (picking Oct 14 & 15) */}
        <div
          style={{
            borderRadius: 22,
            backgroundColor: TRUETYM_COLORS.mintBg,
            border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
            padding: 16,
          }}
        >
          <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 18, color: TRUETYM_COLORS.forest, marginBottom: 10 }}>
            October · Pick Leave Dates
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
            {Array.from({ length: 14 }, (_, i) => {
              const dayNum = i + 8;
              const selected =
                (dayNum === 14 && date1Picked) ||
                (dayNum === 15 && date2Picked);
              return (
                <div
                  key={dayNum}
                  style={{
                    height: 44,
                    borderRadius: 10,
                    backgroundColor: selected ? TRUETYM_COLORS.emerald : "#FFFFFF",
                    color: selected ? "#FFFFFF" : TRUETYM_COLORS.forest,
                    border: `1.5px solid ${selected ? TRUETYM_COLORS.forest : TRUETYM_COLORS.mintBorder}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Manrope",
                    fontWeight: 800,
                    fontSize: 16,
                  }}
                >
                  {dayNum}
                </div>
              );
            })}
          </div>
        </div>

        <div
          style={{
            backgroundColor: date2Picked ? TRUETYM_COLORS.forest : TRUETYM_COLORS.emerald,
            color: date2Picked ? TRUETYM_COLORS.lime : "#FFFFFF",
            padding: "14px 20px",
            borderRadius: 18,
            textAlign: "center",
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 19,
          }}
        >
          {date2Picked ? "Sent for Approval ✓" : "Select Dates"}
        </div>
      </div>

      {/* RIGHT: Team Calendar + Deducted-Day Counter dropping 2 -> 1 */}
      <div
        style={{
          position: "absolute",
          right: 72,
          top: 145,
          width: 780,
          backgroundColor: "#FFFFFF",
          borderRadius: 32,
          border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
          boxShadow: "0 24px 64px rgba(28, 78, 57, 0.12)",
          padding: "28px 30px",
          display: "flex",
          flexDirection: "column",
          gap: 22,
          transform: `translateX(${interpolate(rightEnter, [0, 1], [80, 0])}px)`,
          opacity: interpolate(rightEnter, [0, 0.3], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 28, color: TRUETYM_COLORS.forest }}>
              Team Calendar · Built-in Holidays
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 17, color: TRUETYM_COLORS.mutedInk }}>
              Smart deduction excludes public holidays
            </div>
          </div>

          {/* Deducted-day counter visibly dropping 2 -> 1! */}
          <div
            style={{
              backgroundColor: holidayApplied ? TRUETYM_COLORS.forest : TRUETYM_COLORS.mintSurface,
              border: `3px solid ${holidayApplied ? TRUETYM_COLORS.lime : TRUETYM_COLORS.emerald}`,
              borderRadius: 22,
              padding: "12px 24px",
              display: "flex",
              alignItems: "center",
              gap: 14,
              transform: `scale(${
                holidayApplied
                  ? interpolate(counterBounce, [0, 0.5, 1], [1.22, 0.96, 1])
                  : 1
              })`,
            }}
          >
            <span
              style={{
                fontFamily: "Manrope",
                fontWeight: 700,
                fontSize: 18,
                color: holidayApplied ? "#FFFFFF" : TRUETYM_COLORS.forest,
              }}
            >
              Days Deducted:
            </span>
            <span
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 42,
                color: holidayApplied ? TRUETYM_COLORS.lime : TRUETYM_COLORS.emerald,
              }}
            >
              {frame < 162 ? 0 : holidayApplied ? 1 : 2}
            </span>
          </div>
        </div>

        {/* 7x3 Team Calendar Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 10 }}>
          {Array.from({ length: 21 }, (_, idx) => {
            const d = idx + 1;
            const isOct14 = d === 14;
            const isOct15 = d === 15;
            const filledLeave = (isOct14 || isOct15) && frame >= 162;
            const isHoliday = isOct15 && frame >= 208;

            return (
              <div
                key={d}
                style={{
                  position: "relative",
                  height: 112,
                  borderRadius: 16,
                  backgroundColor: TRUETYM_COLORS.mintBg,
                  border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
                  padding: "8px 10px",
                  overflow: "hidden",
                }}
              >
                <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 16, color: TRUETYM_COLORS.mutedInk }}>
                  {d}
                </span>

                {filledLeave && !isHoliday && (
                  <div
                    style={{
                      position: "absolute",
                      left: 6,
                      right: 6,
                      bottom: 8,
                      height: 48,
                      borderRadius: 12,
                      backgroundColor: TRUETYM_COLORS.emerald,
                      color: "#FFFFFF",
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 14,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: `scale(${calFill})`,
                    }}
                  >
                    Maya ✓
                  </div>
                )}

                {isHoliday && (
                  <div
                    style={{
                      position: "absolute",
                      left: 6,
                      right: 6,
                      bottom: 8,
                      height: 62,
                      borderRadius: 12,
                      backgroundColor: TRUETYM_COLORS.forest,
                      border: `2px solid ${TRUETYM_COLORS.lime}`,
                      color: TRUETYM_COLORS.lime,
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 13,
                      textAlign: "center",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: `translateY(${interpolate(holidaySlide, [0, 1], [60, 0])}px)`,
                    }}
                  >
                    <span>HOLIDAY</span>
                    <span style={{ color: "#FFFFFF", fontSize: 11 }}>0 Leave Cost</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <SceneCaptionPill name="OE Scene 5 caption">
        Leave balances · Apply &amp; approve · Holiday calendar → Holidays never cost a leave day
      </SceneCaptionPill>
    </div>
  );
};

export const OE5LeaveHolidays = Interactive.create({
  Component: OE5LeaveHolidaysInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
