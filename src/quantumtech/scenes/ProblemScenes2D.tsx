import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ENTER, POP } from "../anim";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_COLORS } from "../theme";

/**
 * Beat 2 (0:03 - 0:08): Paper-cut register pages flipping, ink blot spreading,
 * steel almirah doors closing and padlock snapping shut.
 */
export const PaperChaos2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..150
  const { fps } = useVideoConfig();

  const cardEnter = spring({ frame, fps, config: ENTER });
  const pageFlip1 = interpolate(frame, [10, 38], [0, -165], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const pageFlip2 = interpolate(frame, [28, 56], [0, -165], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const inkSpread = interpolate(frame, [24, 65], [0.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Almirah doors slam shut at frame 72..98
  const doorClose = interpolate(frame, [68, 96], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.32, 0, 0.18, 1),
  });

  // Padlock snaps shut at frame 98
  const lockPop = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: POP,
  });
  const shackleDrop = interpolate(
    spring({ frame: Math.max(0, frame - 108), fps, config: ENTER }),
    [0, 1],
    [-22, 0],
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#201B16",
        backgroundImage:
          "radial-gradient(circle at 50% 48%, #332A22 0%, #16120E 78%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Paper-cut Stage Container inside safe vertical band */}
      <div
        style={{
          position: "relative",
          width: 760,
          height: 760,
          marginTop: 120,
          scale: `${interpolate(cardEnter, [0, 1], [0.9, 1])}`,
          opacity: interpolate(frame, [0, 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {/* Almirah Steel Cabinet Frame */}
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 40,
            width: 580,
            height: 670,
            borderRadius: 28,
            backgroundColor: "#3E4752",
            border: "10px solid #262D35",
            boxShadow: "18px 22px 0px rgba(0,0,0,0.45)",
            overflow: "hidden",
          }}
        >
          {/* Interior Shelf with Open Register */}
          <div
            style={{
              position: "absolute",
              inset: 28,
              backgroundColor: "#1E242B",
              borderRadius: 14,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Open Paper Register */}
            <div
              style={{
                position: "relative",
                width: 430,
                height: 310,
                backgroundColor: QT_COLORS.paperBeige,
                borderRadius: 14,
                border: "6px solid #5C2822",
                boxShadow: "10px 14px 0px rgba(0,0,0,0.35)",
                rotate: "-1.5deg",
                display: "flex",
                overflow: "hidden",
              }}
            >
              {/* Left page */}
              <div
                style={{
                  flex: 1,
                  padding: 20,
                  borderRight: "3px solid #B5A992",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_DEVANAGARI,
                    fontSize: 20,
                    fontWeight: 700,
                    color: "#4A3E32",
                  }}
                >
                  हाज़िरी रजिस्टर
                </div>
                {[1, 2, 3, 4, 5].map((r) => (
                  <div
                    key={r}
                    style={{
                      height: 12,
                      borderRadius: 4,
                      backgroundColor: r === 3 ? QT_COLORS.danger : "#C8BDA6",
                      width: r === 3 ? "85%" : "95%",
                    }}
                  />
                ))}
              </div>

              {/* Right page + Flipping sheets */}
              <div style={{ flex: 1, position: "relative", padding: 20 }}>
                {[1, 2, 3, 4, 5].map((r) => (
                  <div
                    key={r}
                    style={{
                      height: 12,
                      marginBottom: 14,
                      borderRadius: 4,
                      backgroundColor: "#C8BDA6",
                      width: "90%",
                    }}
                  />
                ))}

                {/* Flipping Page 1 */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: "#F5EFE0",
                    borderLeft: "2px solid #B5A992",
                    transformOrigin: "left center",
                    transform: `perspective(900px) rotateY(${pageFlip1}deg)`,
                    backfaceVisibility: "hidden",
                  }}
                />
                {/* Flipping Page 2 */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: "#EFE6D2",
                    borderLeft: "2px solid #B5A992",
                    transformOrigin: "left center",
                    transform: `perspective(900px) rotateY(${pageFlip2}deg)`,
                    backfaceVisibility: "hidden",
                  }}
                />

                {/* Spreading Ink Blot SVG */}
                <svg
                  width={150}
                  height={150}
                  viewBox="0 0 120 120"
                  style={{
                    position: "absolute",
                    right: 22,
                    bottom: 18,
                    scale: `${inkSpread}`,
                    opacity: 0.85,
                  }}
                >
                  <path
                    d="M60 15 C78 12, 96 28, 92 48 C108 60, 102 88, 80 92 C68 106, 42 104, 34 86 C14 80, 14 50, 30 40 C28 22, 44 18, 60 15 Z"
                    fill="#262A36"
                  />
                </svg>
              </div>
            </div>

            <div
              style={{
                marginTop: 28,
                fontFamily: FONT_LATIN,
                fontSize: 22,
                fontWeight: 700,
                color: "#94A3B8",
                letterSpacing: "0.08em",
              }}
            >
              NO LIVE STATUS • PAPER ONLY
            </div>
          </div>

          {/* Left Almirah Door */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: "50%",
              height: "100%",
              backgroundColor: "#505B68",
              borderRight: "4px solid #262D35",
              translate: `${interpolate(doorClose, [0, 1], [-270, 0])}px 0px`,
              boxShadow: "inset -14px 0 0 rgba(0,0,0,0.18)",
            }}
          >
            <div
              style={{
                position: "absolute",
                right: 22,
                top: "46%",
                width: 14,
                height: 90,
                borderRadius: 7,
                backgroundColor: "#242B33",
              }}
            />
          </div>

          {/* Right Almirah Door */}
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              width: "50%",
              height: "100%",
              backgroundColor: "#48525E",
              borderLeft: "4px solid #262D35",
              translate: `${interpolate(doorClose, [0, 1], [270, 0])}px 0px`,
              boxShadow: "inset 14px 0 0 rgba(0,0,0,0.18)",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 22,
                top: "46%",
                width: 14,
                height: 90,
                borderRadius: 7,
                backgroundColor: "#242B33",
              }}
            />
          </div>
        </div>

        {/* Heavy Padlock snapping onto closed doors */}
        {frame >= 96 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "48%",
              translate: "-50% -50%",
              scale: `${interpolate(lockPop, [0, 1], [0.2, 1.05])}`,
              rotate: "1.5deg",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <svg width={180} height={210} viewBox="0 0 180 210">
              {/* Shackle */}
              <path
                d="M52 92 V56 C52 32, 128 32, 128 56 V92"
                fill="none"
                stroke="#CBD5E1"
                strokeWidth={18}
                strokeLinecap="round"
                transform={`translate(0, ${shackleDrop})`}
              />
              {/* Lock body */}
              <rect
                x={26}
                y={84}
                width={128}
                height={108}
                rx={24}
                fill={QT_COLORS.danger}
                stroke="#181212"
                strokeWidth={8}
              />
              {/* Keyhole */}
              <circle cx={90} cy={130} r={14} fill="#181212" />
              <path d="M84 136 L96 136 L100 166 L80 166 Z" fill="#181212" />
            </svg>
            <div
              style={{
                marginTop: -6,
                padding: "8px 22px",
                borderRadius: 12,
                backgroundColor: "#14181F",
                border: `3px solid ${QT_COLORS.danger}`,
                fontFamily: FONT_LATIN,
                fontSize: 22,
                fontWeight: 800,
                color: QT_COLORS.danger,
                letterSpacing: "0.1em",
              }}
            >
              LOCKED IN ALMIRAH
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Beat 3 (0:08 - 0:14): Empty classroom chair, clock rapidly sweeping 8AM -> 5PM,
 * color grading cooling as evening falls and worry sets in.
 */
export const EmptyChair2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..180
  const { fps } = useVideoConfig();

  // Rapid clock sweep 8:00 AM -> 5:00 PM over frames 14..90
  const sweepProgress = interpolate(frame, [14, 96], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.8, 0.3, 1),
  });

  // 9 hours = 540 minutes; minute hand rotates 9 full turns, hour hand sweeps 8 -> 17 (270 deg)
  const hourAngleDeg = interpolate(sweepProgress, [0, 1], [240, 510]);
  const minuteAngleDeg = sweepProgress * 360 * 9;

  const currentHourFloat = interpolate(sweepProgress, [0, 1], [8, 17]);
  const hourInt = Math.floor(currentHourFloat);
  const displayHour = hourInt > 12 ? hourInt - 12 : hourInt;
  const amPm = hourInt >= 12 ? "PM" : "AM";
  const timeText = `${String(displayHour).padStart(2, "0")}:00 ${amPm}`;

  // Cool color shift as day turns into evening
  const bgCool = interpolate(sweepProgress, [0, 1], [0, 1]);
  const alertPop = spring({
    frame: Math.max(0, frame - 98),
    fps,
    config: ENTER,
  });

  const bgColor = bgCool < 0.5 ? "#1B1E26" : "#0B1220";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: bgColor,
        backgroundImage: `radial-gradient(circle at 50% 56%, rgba(56, 189, 248, ${
          0.08 + bgCool * 0.1
        }) 0%, #050912 75%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "relative",
          width: 820,
          height: 660,
          marginTop: -40,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Top Clock Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            padding: "22px 36px",
            borderRadius: 32,
            backgroundColor: "rgba(15, 23, 42, 0.88)",
            border: `2px solid ${
              sweepProgress > 0.9 ? QT_COLORS.danger : "rgba(148, 163, 184, 0.35)"
            }`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
          }}
        >
          {/* Analog Clock SVG */}
          <svg width={116} height={116} viewBox="0 0 120 120">
            <circle
              cx={60}
              cy={60}
              r={52}
              fill="#0F172A"
              stroke={sweepProgress > 0.9 ? QT_COLORS.danger : "#94A3B8"}
              strokeWidth={5}
            />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
              <line
                key={deg}
                x1={60}
                y1={14}
                x2={60}
                y2={20}
                stroke="#64748B"
                strokeWidth={3}
                transform={`rotate(${deg} 60 60)`}
              />
            ))}
            {/* Hour hand */}
            <line
              x1={60}
              y1={60}
              x2={60}
              y2={32}
              stroke={QT_COLORS.white}
              strokeWidth={6}
              strokeLinecap="round"
              transform={`rotate(${hourAngleDeg} 60 60)`}
            />
            {/* Minute hand */}
            <line
              x1={60}
              y1={60}
              x2={60}
              y2={20}
              stroke={sweepProgress > 0.9 ? QT_COLORS.danger : QT_COLORS.accent}
              strokeWidth={4}
              strokeLinecap="round"
              transform={`rotate(${minuteAngleDeg} 60 60)`}
            />
            <circle cx={60} cy={60} r={5} fill={QT_COLORS.white} />
          </svg>

          <div>
            <div
              style={{
                fontFamily: FONT_LATIN,
                fontSize: 20,
                fontWeight: 600,
                color: "#94A3B8",
                letterSpacing: "0.08em",
              }}
            >
              SCHOOL DAY TIMELINE
            </div>
            <div
              style={{
                fontFamily: FONT_LATIN,
                fontSize: 52,
                fontWeight: 800,
                color: sweepProgress > 0.9 ? QT_COLORS.danger : QT_COLORS.white,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {timeText}
            </div>
          </div>
        </div>

        {/* Empty Classroom Desk & Chair Vector */}
        <div
          style={{
            position: "relative",
            width: 560,
            height: 360,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Cold spotlight cone */}
          <div
            style={{
              position: "absolute",
              width: 440,
              height: 360,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(148,163,184,0.16) 0%, rgba(15,23,42,0) 70%)",
            }}
          />
          <svg width={440} height={330} viewBox="0 0 440 330">
            {/* Floor shadow */}
            <ellipse cx={220} cy={292} rx={170} ry={22} fill="rgba(0,0,0,0.45)" />
            {/* Desk legs */}
            <rect x={95} y={135} width={16} height={150} rx={4} fill="#334155" />
            <rect x={329} y={135} width={16} height={150} rx={4} fill="#334155" />
            {/* Desk top */}
            <rect
              x={68}
              y={116}
              width={304}
              height={26}
              rx={8}
              fill="#64748B"
              stroke="#1E293B"
              strokeWidth={4}
            />
            {/* Empty Chair Backrest */}
            <rect
              x={152}
              y={46}
              width={136}
              height={54}
              rx={10}
              fill="#475569"
              stroke="#1E293B"
              strokeWidth={4}
            />
            {/* Chair legs */}
            <rect x={166} y={98} width={12} height={192} rx={4} fill="#1E293B" />
            <rect x={262} y={98} width={12} height={192} rx={4} fill="#1E293B" />
            {/* Chair seat */}
            <rect
              x={144}
              y={192}
              width={152}
              height={18}
              rx={6}
              fill="#64748B"
              stroke="#1E293B"
              strokeWidth={3}
            />
            {/* Question mark hovering over empty seat */}
            <text
              x={220}
              y={168}
              textAnchor="middle"
              fill={QT_COLORS.danger}
              fontSize={58}
              fontWeight={800}
              fontFamily={FONT_LATIN}
              opacity={interpolate(Math.sin(frame * 0.14), [-1, 1], [0.55, 1])}
            >
              ?
            </text>
          </svg>
        </div>

        {/* Warning Status Pill */}
        <div
          style={{
            opacity: alertPop,
            translate: `0px ${interpolate(alertPop, [0, 1], [24, 0])}px`,
            padding: "18px 34px",
            borderRadius: 24,
            backgroundColor: "rgba(229, 72, 77, 0.16)",
            border: `2px solid ${QT_COLORS.danger}`,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              backgroundColor: QT_COLORS.danger,
            }}
          />
          <span
            style={{
              fontFamily: FONT_DEVANAGARI,
              fontSize: 30,
              fontWeight: 700,
              color: "#FECACA",
            }}
          >
            शाम 5 बजे तक घर पर कोई खबर नहीं
          </span>
        </div>
      </div>
    </div>
  );
};
