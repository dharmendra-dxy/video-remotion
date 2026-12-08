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
import { FlatAvatar } from "../components/FlatAvatar";
import { SceneCaptionPill } from "../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../theme";

type RequestSpec = {
  title: string;
  sub: string;
  tagColor: string;
  tagBg: string;
  arriveFrame: number;
  approveFrame: number;
  calendarCells: number[];
};

const REQUESTS: RequestSpec[] = [
  {
    title: "Annual Leave · 2d",
    sub: "Aarav K. · Oct 10–11",
    tagColor: TRUETYM_COLORS.emerald,
    tagBg: "#DCFCE7",
    arriveFrame: 6,
    approveFrame: 36,
    calendarCells: [9, 10],
  },
  {
    title: "Sick Leave · 1d",
    sub: "Maya R. · Oct 15",
    tagColor: "#15803D",
    tagBg: "#BBF7D0",
    arriveFrame: 32,
    approveFrame: 68,
    calendarCells: [14],
  },
  {
    title: "Festival Holiday",
    sub: "Org Calendar · Oct 24",
    tagColor: TRUETYM_COLORS.forest,
    tagBg: "#D1FAE5",
    arriveFrame: 60,
    approveFrame: 98,
    calendarCells: [23],
  },
];

const Scene5LeaveInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const layoutEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  // Manager avatar subtle swipe nudge on each approval
  const swipePulse1 = Math.sin(
    interpolate(frame, [32, 46], [0, Math.PI], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const swipePulse2 = Math.sin(
    interpolate(frame, [64, 78], [0, Math.PI], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const swipePulse3 = Math.sin(
    interpolate(frame, [94, 108], [0, Math.PI], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const swipeOffset = (swipePulse1 + swipePulse2 + swipePulse3) * 28;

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
      {/* Background Calendar Card filling with color-coded blocks */}
      <div
        style={{
          position: "absolute",
          top: 90,
          width: 1460,
          height: 520,
          borderRadius: 30,
          backgroundColor: "#FFFFFF",
          border: `2.5px solid ${TRUETYM_COLORS.mintBorder}`,
          boxShadow: "0 20px 60px rgba(28, 78, 57, 0.08)",
          padding: "24px 32px",
          opacity: interpolate(layoutEnter, [0, 0.4], [0, 0.96], {
            extrapolateRight: "clamp",
          }),
          transform: `scale(${interpolate(layoutEnter, [0, 1], [0.95, 1])})`,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 18,
          }}
        >
          <span
            style={{
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 28,
              color: TRUETYM_COLORS.forest,
            }}
          >
            Team Leave &amp; Holiday Calendar · October
          </span>
          <div style={{ display: "flex", gap: 18 }}>
            {[
              { label: "Annual Leave", color: TRUETYM_COLORS.emerald },
              { label: "Sick Leave", color: "#4ADE80" },
              { label: "Holiday", color: TRUETYM_COLORS.forest },
            ].map((leg) => (
              <div
                key={leg.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  fontSize: 18,
                  color: TRUETYM_COLORS.mutedInk,
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 4,
                    backgroundColor: leg.color,
                  }}
                />
                {leg.label}
              </div>
            ))}
          </div>
        </div>

        {/* 28-day simplified calendar grid (7x4) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: 10,
          }}
        >
          {Array.from({ length: 28 }, (_, dayIdx) => {
            const matchedReq = REQUESTS.find((r) =>
              r.calendarCells.includes(dayIdx),
            );
            const blockSpring = matchedReq
              ? spring({
                  frame: frame - (matchedReq.approveFrame + 4),
                  fps,
                  config: { damping: 14, stiffness: 160 },
                })
              : 0;
            const isFilled = matchedReq && blockSpring > 0.05;

            return (
              <div
                key={dayIdx}
                style={{
                  height: 88,
                  borderRadius: 14,
                  backgroundColor: TRUETYM_COLORS.mintBg,
                  border: `1.5px solid ${TRUETYM_COLORS.mintBorder}`,
                  padding: "8px 12px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    fontFamily: "Manrope",
                    fontWeight: 700,
                    fontSize: 16,
                    color: TRUETYM_COLORS.mutedInk,
                  }}
                >
                  {dayIdx + 1}
                </span>

                {isFilled && matchedReq && (
                  <div
                    style={{
                      position: "absolute",
                      left: 8,
                      right: 8,
                      bottom: 8,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: matchedReq.tagColor,
                      color: "#FFFFFF",
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 14,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: `scale(${blockSpring})`,
                    }}
                  >
                    {dayIdx === 23 ? "HOLIDAY ✓" : "APPROVED ✓"}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Foreground Pipeline + Single Inbox Tray */}
      <div
        style={{
          position: "relative",
          width: 1460,
          height: 290,
          marginTop: 430,
          marginBottom: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Pipeline Conveyor Line */}
        <div
          style={{
            position: "relative",
            width: 860,
            height: 156,
            borderRadius: 28,
            backgroundColor: "rgba(255, 255, 255, 0.94)",
            border: `3px solid ${TRUETYM_COLORS.emerald}`,
            boxShadow: "0 20px 50px rgba(28, 78, 57, 0.14)",
            display: "flex",
            alignItems: "center",
            padding: "0 28px",
            overflow: "hidden",
          }}
        >
          {/* Animated directional chevrons */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              gap: 64,
              paddingLeft: (frame * 3) % 88,
              opacity: 0.16,
            }}
          >
            {Array.from({ length: 12 }, (_, i) => (
              <svg key={i} width="32" height="44" viewBox="0 0 24 36">
                <path
                  d="M 4 4 L 18 18 L 4 32"
                  fill="none"
                  stroke={TRUETYM_COLORS.emerald}
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ))}
          </div>

          {/* Three Request Cards traveling along the pipeline */}
          {REQUESTS.map((req, idx) => {
            const travel = interpolate(
              frame,
              [req.arriveFrame, req.arriveFrame + 24],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.22, 1, 0.36, 1),
              },
            );
            const approved = frame >= req.approveFrame;
            const swipeOut = interpolate(
              frame,
              [req.approveFrame, req.approveFrame + 18],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.4, 0, 0.2, 1),
              },
            );

            const x =
              interpolate(travel, [0, 1], [-320, 520 - idx * 14]) +
              interpolate(swipeOut, [0, 1], [0, 390]);

            return (
              <div
                key={req.title}
                style={{
                  position: "absolute",
                  left: 24,
                  width: 310,
                  height: 112,
                  borderRadius: 20,
                  backgroundColor: approved ? "#ECFDF5" : "#FFFFFF",
                  border: `3px solid ${
                    approved ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder
                  }`,
                  boxShadow: "0 14px 32px rgba(28, 78, 57, 0.14)",
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transform: `translateX(${x}px) scale(${1 - swipeOut * 0.15})`,
                  opacity:
                    interpolate(travel, [0, 0.15], [0, 1], {
                      extrapolateRight: "clamp",
                    }) *
                    interpolate(swipeOut, [0.55, 1], [1, 0], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    }),
                  zIndex: 10 - idx,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 21,
                      color: TRUETYM_COLORS.forest,
                    }}
                  >
                    {req.title}
                  </div>
                  <div
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 600,
                      fontSize: 16,
                      color: TRUETYM_COLORS.mutedInk,
                      marginTop: 4,
                    }}
                  >
                    {req.sub}
                  </div>
                </div>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 9999,
                    backgroundColor: approved
                      ? TRUETYM_COLORS.emerald
                      : req.tagBg,
                    color: approved ? "#FFFFFF" : req.tagColor,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Manrope",
                    fontWeight: 800,
                    fontSize: 22,
                  }}
                >
                  {approved ? "✓" : "→"}
                </div>
              </div>
            );
          })}
        </div>

        {/* Single Unified Inbox Tray + Manager Avatar swiping */}
        <div
          style={{
            position: "relative",
            width: 540,
            height: 200,
            borderRadius: 30,
            backgroundColor: TRUETYM_COLORS.forest,
            border: `4px solid ${TRUETYM_COLORS.lime}`,
            boxShadow: "0 24px 60px rgba(28, 78, 57, 0.28)",
            padding: "24px 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 28,
                color: "#FFFFFF",
              }}
            >
              One Approval Inbox
            </div>
            <div
              style={{
                fontFamily: "Manrope",
                fontWeight: 600,
                fontSize: 19,
                color: TRUETYM_COLORS.lime,
                marginTop: 6,
              }}
            >
              {frame >= 98
                ? "3 / 3 Approved ✓"
                : frame >= 68
                  ? "2 / 3 Approved ✓"
                  : frame >= 36
                    ? "1 / 3 Approved ✓"
                    : "Swipe to approve"}
            </div>
          </div>

          <div
            style={{
              transform: `translateX(${swipeOffset}px)`,
            }}
          >
            <FlatAvatar
              size={104}
              shirtColor="#19A16F"
              hairColor="#123526"
              status="green"
              badge="check"
            />
          </div>
        </div>
      </div>

      {/* On-screen text */}
      <SceneCaptionPill name="Scene 5 caption">
        Leave · Holidays · Approvals
      </SceneCaptionPill>
    </div>
  );
};

export const Scene5Leave = Interactive.create({
  Component: Scene5LeaveInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
