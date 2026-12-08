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
import { TRUETYM_COLORS } from "../theme";

const Scene1ChaosInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Four beats aligned to VO:
  // 1) "Attendance on paper" -> frame 10
  // 2) "Leave requests on WhatsApp" -> frame 48
  // 3) "Shifts on a whiteboard" -> frame 105
  // 4) "And payroll? A spreadsheet nobody trusts." -> frame 158 (turns red 178-218)
  const paperSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const chatSpring = spring({
    frame: frame - 48,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const boardSpring = spring({
    frame: frame - 105,
    fps,
    config: { damping: 14, stiffness: 115 },
  });
  const sheetSpring = spring({
    frame: frame - 158,
    fps,
    config: { damping: 13, stiffness: 125 },
  });

  // Desk tilts progressively under the clutter weight
  const deskTiltDeg = interpolate(
    frame,
    [18, 68, 118, 168, 210],
    [0, -0.8, -1.7, -2.7, -3.8],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );

  // Subtle peak clutter tremor on "nobody trusts" (frames 195-240)
  const tremorIntensity = interpolate(frame, [188, 215, 240], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeX = Math.sin(frame * 1.9) * 5 * tremorIntensity;
  const shakeY = Math.cos(frame * 2.5) * 3.5 * tremorIntensity;

  // Spreadsheet turning red
  const redMix = interpolate(frame, [175, 212], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Stress expression intensity
  const stressLevel = interpolate(frame, [55, 195], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Wall clock hand rotation
  const minuteAngle = frame * 3.5;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#F6FAF7",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* Subtle room floor & wall backdrop */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 42%, #FFFFFF 0%, #EEF6F1 68%, #E1EFE7 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 230,
          backgroundColor: "#E4EFE9",
          borderTop: "3px solid #D0E3D8",
        }}
      />

      {/* Ticking wall clock behind desk */}
      <svg
        width="150"
        height="150"
        viewBox="0 0 150 150"
        style={{
          position: "absolute",
          top: 110,
          left: 260,
          opacity: 0.9,
        }}
      >
        <circle
          cx="75"
          cy="75"
          r="64"
          fill="#FFFFFF"
          stroke={TRUETYM_COLORS.forest}
          strokeWidth="6"
        />
        <circle cx="75" cy="24" r="3" fill={TRUETYM_COLORS.forest} />
        <circle cx="126" cy="75" r="3" fill={TRUETYM_COLORS.forest} />
        <circle cx="75" cy="126" r="3" fill={TRUETYM_COLORS.forest} />
        <circle cx="24" cy="75" r="3" fill={TRUETYM_COLORS.forest} />
        <line
          x1="75"
          y1="75"
          x2="75"
          y2="44"
          stroke={TRUETYM_COLORS.forest}
          strokeWidth="5"
          strokeLinecap="round"
          transform={`rotate(${minuteAngle * 0.2}, 75, 75)`}
        />
        <line
          x1="75"
          y1="75"
          x2="75"
          y2="30"
          stroke={TRUETYM_COLORS.emerald}
          strokeWidth="3.5"
          strokeLinecap="round"
          transform={`rotate(${minuteAngle}, 75, 75)`}
        />
        <circle cx="75" cy="75" r="5" fill={TRUETYM_COLORS.forest} />
      </svg>

      {/* Main Desk + HR Character Stage (tilts under weight) */}
      <div
        style={{
          position: "relative",
          width: 1300,
          height: 760,
          marginTop: 80,
          transform: `rotate(${deskTiltDeg}deg)`,
          transformOrigin: "50% 82%",
        }}
      >
        {/* Flat-illustration HR Character behind desk */}
        <svg
          width="480"
          height="460"
          viewBox="0 0 480 460"
          style={{
            position: "absolute",
            left: 410,
            top: 90,
          }}
        >
          {/* Chair back */}
          <rect
            x="148"
            y="140"
            width="184"
            height="220"
            rx="34"
            fill="#285F47"
          />
          {/* Torso / Sweater */}
          <path
            d="M 135 370 C 135 262, 345 262, 345 370 L 352 430 L 128 430 Z"
            fill={TRUETYM_COLORS.emerald}
          />
          {/* Collar */}
          <path
            d="M 212 272 L 240 304 L 268 272 Z"
            fill="#FFFFFF"
          />
          {/* Neck */}
          <rect x="220" y="220" width="40" height="58" rx="16" fill="#F2BE9B" />
          {/* Hair back */}
          <circle cx="240" cy="146" r="76" fill="#173D2D" />
          {/* Ears */}
          <circle cx="174" cy="162" r="14" fill="#F2BE9B" />
          <circle cx="306" cy="162" r="14" fill="#F2BE9B" />
          {/* Head */}
          <ellipse cx="240" cy="158" rx="64" ry="70" fill="#F6C8A8" />
          {/* Hair front */}
          <path
            d="M 176 142 C 180 82, 300 82, 304 142 C 280 112, 200 112, 176 142 Z"
            fill="#173D2D"
          />
          {/* Eyebrows (angle up with stress) */}
          <line
            x1="202"
            y1={134 - stressLevel * 6}
            x2="224"
            y2={132 + stressLevel * 3}
            stroke="#173D2D"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <line
            x1="256"
            y1={132 + stressLevel * 3}
            x2="278"
            y2={134 - stressLevel * 6}
            stroke="#173D2D"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Eyes */}
          <circle cx="215" cy="156" r={6 + stressLevel * 2.5} fill="#FFFFFF" />
          <circle cx="265" cy="156" r={6 + stressLevel * 2.5} fill="#FFFFFF" />
          <circle cx="215" cy="156" r="4" fill="#10281E" />
          <circle cx="265" cy="156" r="4" fill="#10281E" />
          {/* Mouth changes from straight to tense wavy */}
          <path
            d={`M 222 ${190 + stressLevel * 4} Q 240 ${190 - stressLevel * 12} 258 ${190 + stressLevel * 4}`}
            fill="none"
            stroke="#10281E"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Sweat drop when stressed */}
          <path
            d="M 294 114 C 294 114, 306 130, 306 138 C 306 144.6, 300.6 150, 294 150 C 287.4 150, 282 144.6, 282 138 C 282 130, 294 114, 294 114 Z"
            fill="#60A5FA"
            opacity={stressLevel}
          />
          {/* Arms reaching up slightly in overwhelm */}
          <path
            d={`M 142 330 C 110 ${350 - stressLevel * 38}, 125 ${385 - stressLevel * 50}, 168 ${382 - stressLevel * 36}`}
            fill="none"
            stroke={TRUETYM_COLORS.emerald}
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path
            d={`M 338 330 C 370 ${350 - stressLevel * 38}, 355 ${385 - stressLevel * 50}, 312 ${382 - stressLevel * 36}`}
            fill="none"
            stroke={TRUETYM_COLORS.emerald}
            strokeWidth="30"
            strokeLinecap="round"
          />
        </svg>

        {/* Desk Surface */}
        <div
          style={{
            position: "absolute",
            left: 130,
            top: 470,
            width: 1040,
            height: 36,
            borderRadius: 18,
            backgroundColor: TRUETYM_COLORS.forest,
            boxShadow: "0 18px 40px rgba(28, 78, 57, 0.18)",
          }}
        />
        {/* Desk Legs */}
        <div
          style={{
            position: "absolute",
            left: 190,
            top: 506,
            width: 24,
            height: 190,
            borderRadius: 8,
            backgroundColor: "#143A2A",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 190,
            top: 506,
            width: 24,
            height: 190,
            borderRadius: 8,
            backgroundColor: "#143A2A",
          }}
        />
        {/* Laptop & Coffee Mug on Desk */}
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 374,
            width: 220,
            height: 98,
            borderRadius: "14px 14px 4px 4px",
            backgroundColor: "#FFFFFF",
            border: `4px solid ${TRUETYM_COLORS.forest}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 9999,
              backgroundColor: "#E7F7EE",
              border: `3px solid ${TRUETYM_COLORS.emerald}`,
            }}
          />
        </div>

        {/* OBJECT 1: Paper Register (flies in from left) */}
        <div
          style={{
            position: "absolute",
            left: 145,
            top: 255,
            width: 295,
            height: 225,
            opacity: interpolate(paperSpring, [0, 0.25], [0, 1], {
              extrapolateRight: "clamp",
            }),
            transform: `translate(${interpolate(paperSpring, [0, 1], [-420, 0])}px, ${interpolate(paperSpring, [0, 1], [-220, 0])}px) rotate(${interpolate(paperSpring, [0, 1], [-28, -9])}deg) scale(${interpolate(paperSpring, [0, 1], [0.7, 1])})`,
          }}
        >
          {/* Stacked messy ledger sheets */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "#FFFFFF",
              borderRadius: 14,
              border: "3px solid #94A3B8",
              boxShadow: "0 16px 34px rgba(16,40,30,0.14)",
              padding: 20,
              transform: "rotate(-6deg)",
            }}
          >
            <div
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 18,
                color: "#334155",
                marginBottom: 12,
                letterSpacing: "0.02em",
              }}
            >
              ATTENDANCE REGISTER
            </div>
            {[0, 1, 2, 3, 4].map((row) => (
              <div
                key={row}
                style={{
                  height: 22,
                  borderBottom: "2px solid #CBD5E1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: "Manrope",
                  fontSize: 14,
                  color: "#64748B",
                }}
              >
                <span>#0{row + 1} _______</span>
                <span style={{ color: row % 2 === 0 ? "#EF4444" : "#334155", fontWeight: 700 }}>
                  {row === 1 ? "??:??" : row === 3 ? "ABS?" : "9:15?"}
                </span>
              </div>
            ))}
          </div>
          {/* Sticky note */}
          <div
            style={{
              position: "absolute",
              right: -18,
              top: -20,
              width: 96,
              height: 78,
              backgroundColor: "#FEF08A",
              border: "2px solid #EAB308",
              borderRadius: 8,
              transform: "rotate(12deg)",
              padding: 10,
              fontFamily: "Manrope",
              fontSize: 13,
              fontWeight: 700,
              color: "#713F12",
            }}
          >
            Sign missing!!
          </div>
        </div>

        {/* OBJECT 2: WhatsApp-style Chat Bubble Stack (flies in from right) */}
        <div
          style={{
            position: "absolute",
            right: 145,
            top: 125,
            width: 340,
            opacity: interpolate(chatSpring, [0, 0.25], [0, 1], {
              extrapolateRight: "clamp",
            }),
            transform: `translate(${interpolate(chatSpring, [0, 1], [420, 0])}px, ${interpolate(chatSpring, [0, 1], [-180, 0])}px) rotate(${interpolate(chatSpring, [0, 1], [18, 5])}deg)`,
          }}
        >
          {[
            { msg: "Hey, on sick leave today 🤒", bg: "#FFFFFF", border: "#CBD5E1" },
            { msg: "Half day approved?? Pls confirm", bg: "#DCFCE7", border: "#86EFAC" },
            { msg: "Swapped my shift w/ Raj!", bg: "#FFFFFF", border: "#CBD5E1" },
            { msg: "URGENT: Leave balance wrong!!", bg: "#FEF2F2", border: "#FCA5A5" },
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: item.bg,
                border: `2.5px solid ${item.border}`,
                borderRadius: 18,
                padding: "13px 18px",
                marginBottom: 10,
                fontFamily: "Manrope",
                fontSize: 18,
                fontWeight: 700,
                color: TRUETYM_COLORS.ink,
                boxShadow: "0 12px 26px rgba(16,40,30,0.10)",
                transform: `translateX(${idx % 2 === 0 ? -10 : 14}px)`,
              }}
            >
              {item.msg}
            </div>
          ))}
          {/* Red unread badge */}
          <div
            style={{
              position: "absolute",
              right: -12,
              top: -16,
              backgroundColor: TRUETYM_COLORS.redAlert,
              color: "#FFFFFF",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 22,
              padding: "6px 14px",
              borderRadius: 9999,
              border: "3px solid #FFFFFF",
              boxShadow: "0 8px 18px rgba(239,68,68,0.35)",
            }}
          >
            99+
          </div>
        </div>

        {/* OBJECT 3: Scribbled Whiteboard Grid (flies in from top-left behind desk) */}
        <div
          style={{
            position: "absolute",
            left: 255,
            top: 40,
            width: 360,
            height: 225,
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            border: "6px solid #475569",
            boxShadow: "0 18px 36px rgba(16,40,30,0.14)",
            padding: 16,
            opacity: interpolate(boardSpring, [0, 0.25], [0, 1], {
              extrapolateRight: "clamp",
            }),
            transform: `translate(${interpolate(boardSpring, [0, 1], [-180, 0])}px, ${interpolate(boardSpring, [0, 1], [-360, 0])}px) rotate(${interpolate(boardSpring, [0, 1], [-22, -6])}deg)`,
          }}
        >
          <div
            style={{
              fontFamily: "Manrope",
              fontSize: 16,
              fontWeight: 800,
              color: "#334155",
              marginBottom: 8,
            }}
          >
            WEEKLY SHIFTS (DO NOT ERASE!)
          </div>
          <svg width="316" height="150" viewBox="0 0 316 150">
            <rect x="2" y="2" width="312" height="146" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
            <line x1="78" y1="2" x2="78" y2="148" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="156" y1="2" x2="156" y2="148" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="234" y1="2" x2="234" y2="148" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="2" y1="50" x2="314" y2="50" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="2" y1="98" x2="314" y2="98" stroke="#CBD5E1" strokeWidth="2" />
            {/* Scribbled messy crossings & arrows */}
            <path d="M 18 28 L 62 18 M 16 18 L 64 32" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
            <path d="M 94 26 Q 130 66 200 74" fill="none" stroke="#1C4E39" strokeWidth="4" strokeDasharray="6 5" />
            <path d="M 174 118 L 288 128 M 252 72 L 298 22" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
            <text x="90" y="132" fontFamily="Manrope" fontWeight="800" fontSize="18" fill="#EF4444">
              DOUBLE BOOKED!
            </text>
          </svg>
        </div>

        {/* OBJECT 4: Spreadsheet that visibly turns RED */}
        <div
          style={{
            position: "absolute",
            right: 170,
            top: 325,
            width: 390,
            backgroundColor: redMix > 0.45 ? "#FEF2F2" : "#FFFFFF",
            borderRadius: 16,
            border: `4px solid ${redMix > 0.45 ? TRUETYM_COLORS.redAlert : "#16A34A"}`,
            boxShadow:
              redMix > 0.45
                ? "0 20px 44px rgba(239, 68, 68, 0.30)"
                : "0 18px 36px rgba(16,40,30,0.16)",
            overflow: "hidden",
            opacity: interpolate(sheetSpring, [0, 0.25], [0, 1], {
              extrapolateRight: "clamp",
            }),
            transform: `translate(${interpolate(sheetSpring, [0, 1], [460, 0])}px, ${interpolate(sheetSpring, [0, 1], [140, 0])}px) rotate(${interpolate(sheetSpring, [0, 1], [20, 7])}deg) scale(${interpolate(sheetSpring, [0, 1], [0.75, 1])})`,
          }}
        >
          {/* Spreadsheet header */}
          <div
            style={{
              backgroundColor: redMix > 0.45 ? TRUETYM_COLORS.redAlert : "#15803D",
              color: "#FFFFFF",
              padding: "10px 16px",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 18,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>Payroll_FINAL_v9_FIXED.xlsx</span>
            <span>{redMix > 0.45 ? "⚠ ERR" : "XLS"}</span>
          </div>
          {/* Grid rows */}
          <div style={{ padding: 12 }}>
            {[
              ["Emp", "Hours", "OT", "Net Pay"],
              ["A. Rao", "184", "#REF!", "₹ 48,???"],
              ["M. Sen", "160", "ERR", "#VALUE!"],
              ["TOTAL", "???", "ERR!", "MISMATCH"],
            ].map((cols, rIdx) => (
              <div
                key={rIdx}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.1fr 0.8fr 0.9fr 1.2fr",
                  gap: 6,
                  marginBottom: 6,
                }}
              >
                {cols.map((cell, cIdx) => {
                  const isErrorCell = rIdx > 0 && cIdx >= 2;
                  return (
                    <div
                      key={cIdx}
                      style={{
                        backgroundColor:
                          rIdx === 0
                            ? "#F1F5F9"
                            : isErrorCell && redMix > 0.25
                              ? `rgba(239, 68, 68, ${0.15 + redMix * 0.28})`
                              : "#FFFFFF",
                        border: `1.5px solid ${
                          isErrorCell && redMix > 0.25 ? "#EF4444" : "#CBD5E1"
                        }`,
                        borderRadius: 6,
                        padding: "6px 8px",
                        fontFamily: "Manrope",
                        fontSize: 15,
                        fontWeight: rIdx === 0 || isErrorCell ? 800 : 600,
                        color:
                          isErrorCell && redMix > 0.25
                            ? "#B91C1C"
                            : "#1E293B",
                        textAlign: cIdx === 0 ? "left" : "right",
                      }}
                    >
                      {cell}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Scene1Chaos = Interactive.create({
  Component: Scene1ChaosInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
