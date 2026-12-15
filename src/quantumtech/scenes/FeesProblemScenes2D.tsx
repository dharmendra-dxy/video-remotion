import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ENTER, POP } from "../anim";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_BLUE_COLORS } from "../theme";

const TAPE_ROWS = [
  "₹ 4,500 +",
  "₹ 2,800 +",
  "₹ 1,950 +",
  "₹ 6,200 +",
  "₹ ???   +",
  "₹ 3,400 +",
  "ERR: MISMATCH!",
] as const;

/**
 * Beat 2 (0:04 - 0:11): Three separate messy piles drop in (Receipt Book,
 * Kaccha Register, 3-Day Defaulter File) while an adding calculator prints
 * an endlessly growing paper tape.
 */
export const ThreePiles2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..210
  const { fps } = useVideoConfig();

  const pile1 = spring({ frame: Math.max(0, frame - 4), fps, config: POP });
  const pile2 = spring({ frame: Math.max(0, frame - 44), fps, config: POP });
  const pile3 = spring({ frame: Math.max(0, frame - 84), fps, config: POP });
  const calcPop = spring({ frame: Math.max(0, frame - 66), fps, config: ENTER });

  const tapeLength = interpolate(frame, [70, 145], [40, 440], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const piles = [
    {
      sp: pile1,
      title: "1. रसीद बुक अलग",
      sub: "कार्बन कॉपी धुंधली",
      badge: "BOOK #12",
      accent: QT_BLUE_COLORS.brand,
      rot: "-2deg",
    },
    {
      sp: pile2,
      title: "2. कच्चा रजिस्टर अलग",
      sub: "काट-छाँट और पेंसिल नोट्स",
      badge: "ROUGH LEDGER",
      accent: QT_BLUE_COLORS.accent,
      rot: "1.5deg",
    },
    {
      sp: pile3,
      title: "3. डिफॉल्टर लिस्ट",
      sub: "मिलाने में लग जाते हैं",
      badge: "3 दिन बर्बाद",
      accent: QT_BLUE_COLORS.danger,
      rot: "-1.2deg",
    },
  ] as const;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#EEF3FA",
        backgroundImage:
          "linear-gradient(rgba(29, 78, 216, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(29, 78, 216, 0.05) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      {/* Left Column: 3 Falling Paper-Cut Stacks */}
      <div
        style={{
          position: "absolute",
          left: 84,
          top: 470,
          width: 500,
          display: "flex",
          flexDirection: "column",
          gap: 30,
        }}
      >
        {piles.map((p, idx) => {
          const dropY = interpolate(p.sp, [0, 1], [-120, 0]);
          const opacity = interpolate(p.sp, [0, 0.25], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={idx}
              style={{
                opacity,
                translate: `0px ${dropY}px`,
                rotate: p.rot,
                backgroundColor: QT_BLUE_COLORS.white,
                borderRadius: 24,
                border: `3px solid ${p.accent}`,
                boxShadow: "10px 12px 0px rgba(15, 23, 42, 0.14)",
                padding: "24px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_DEVANAGARI,
                    fontSize: 32,
                    fontWeight: 800,
                    color: QT_BLUE_COLORS.ink,
                  }}
                >
                  {p.title}
                </span>
                <span
                  style={{
                    padding: "6px 14px",
                    borderRadius: 12,
                    backgroundColor:
                      idx === 2 ? "#FEE2E2" : QT_BLUE_COLORS.bgSoftBlue,
                    fontFamily: `${FONT_DEVANAGARI}, ${FONT_LATIN}`,
                    fontSize: 18,
                    fontWeight: 800,
                    color: p.accent,
                  }}
                >
                  {p.badge}
                </span>
              </div>
              <span
                style={{
                  fontFamily: FONT_DEVANAGARI,
                  fontSize: 23,
                  fontWeight: 600,
                  color: QT_BLUE_COLORS.muted,
                }}
              >
                {p.sub}
              </span>
            </div>
          );
        })}
      </div>

      {/* Right Column: Paper-Cut Calculator + Unrolling Tape */}
      <div
        style={{
          position: "absolute",
          right: 84,
          top: 480,
          width: 350,
          opacity: calcPop,
          translate: `0px ${interpolate(calcPop, [0, 1], [50, 0])}px`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Unrolling Calculator Paper Tape */}
        <div
          style={{
            width: 260,
            height: tapeLength,
            backgroundColor: "#FFFDF8",
            border: "2.5px solid #CBD5E1",
            borderBottom: "none",
            borderRadius: "14px 14px 0 0",
            boxShadow: "8px 8px 0px rgba(15, 23, 42, 0.08)",
            padding: "18px 20px",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {TAPE_ROWS.map((line, i) => (
            <div
              key={i}
              style={{
                fontFamily: FONT_LATIN,
                fontSize: i === TAPE_ROWS.length - 1 ? 22 : 24,
                fontWeight: 800,
                color:
                  i >= 4 ? QT_BLUE_COLORS.danger : QT_BLUE_COLORS.brandDeep,
                borderBottom: "1px dashed #CBD5E1",
                paddingBottom: 6,
              }}
            >
              {line}
            </div>
          ))}
        </div>

        {/* Calculator Body */}
        <div
          style={{
            width: 310,
            backgroundColor: QT_BLUE_COLORS.brandDeep,
            borderRadius: 28,
            border: "5px solid #0F172A",
            boxShadow: "12px 14px 0px rgba(15, 23, 42, 0.22)",
            padding: 22,
            rotate: "1.5deg",
          }}
        >
          {/* LCD Screen */}
          <div
            style={{
              backgroundColor: "#DBEAFE",
              borderRadius: 14,
              padding: "14px 18px",
              textAlign: "right",
              fontFamily: FONT_LATIN,
              fontSize: 34,
              fontWeight: 800,
              color: QT_BLUE_COLORS.danger,
              marginBottom: 18,
              border: "2px solid #93C5FD",
            }}
          >
            3 DAYS...
          </div>
          {/* Keypad Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 10,
            }}
          >
            {[
              "7", "8", "9", "÷",
              "4", "5", "6", "×",
              "1", "2", "3", "-",
              "C", "0", "=", "+",
            ].map((k) => (
              <div
                key={k}
                style={{
                  height: 44,
                  borderRadius: 10,
                  backgroundColor:
                    k === "=" || k === "+"
                      ? QT_BLUE_COLORS.brandBright
                      : k === "C"
                        ? QT_BLUE_COLORS.danger
                        : "#1E3A8A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT_LATIN,
                  fontSize: 20,
                  fontWeight: 800,
                  color: QT_BLUE_COLORS.white,
                }}
              >
                {k}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Beat 3 (0:11 - 0:17): Parent speech bubble ("साहब, मैंने तो जमा कर दी थी"),
 * paper receipt blowing away in wind & disappearing, leaving question marks.
 */
export const LostReceipt2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..180
  const { fps } = useVideoConfig();

  const bubblePop = spring({ frame: Math.max(0, frame - 42), fps, config: POP });
  const slotPop = spring({ frame: Math.max(0, frame - 10), fps, config: ENTER });

  // Receipt detaches at frame 124 (~15.0s "रसीद? वो मिल नहीं रही") and blows away
  const blow = interpolate(frame, [124, 188], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.32, 0, 0.25, 1),
  });

  const receiptX = interpolate(blow, [0, 0.4, 1], [0, 190, 560]);
  const receiptY = interpolate(blow, [0, 0.4, 1], [0, -140, -340]);
  const receiptRot = interpolate(blow, [0, 1], [-2, 34]);
  const receiptOpacity = interpolate(blow, [0.55, 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const qPop = spring({ frame: Math.max(0, frame - 158), fps, config: POP });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: QT_BLUE_COLORS.bgProblem,
        backgroundImage:
          "radial-gradient(circle at 50% 52%, #FFFFFF 0%, #E2E8F0 95%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Parent Speech Bubble */}
      <div
        style={{
          marginTop: 460,
          width: 820,
          opacity: interpolate(bubblePop, [0, 0.3], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: `${interpolate(bubblePop, [0, 1], [0.82, 1])}`,
          backgroundColor: QT_BLUE_COLORS.white,
          borderRadius: 32,
          border: `3.5px solid ${QT_BLUE_COLORS.brand}`,
          boxShadow: "12px 14px 0px rgba(29, 78, 216, 0.14)",
          padding: "26px 36px",
          display: "flex",
          alignItems: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            width: 78,
            height: 78,
            borderRadius: 24,
            backgroundColor: QT_BLUE_COLORS.bgSoftBlue,
            border: `2.5px solid ${QT_BLUE_COLORS.brandBright}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_LATIN,
            fontSize: 34,
            fontWeight: 800,
            color: QT_BLUE_COLORS.brand,
            flexShrink: 0,
          }}
        >
          “ ”
        </div>
        <div>
          <div
            style={{
              fontFamily: FONT_LATIN,
              fontSize: 19,
              fontWeight: 800,
              color: QT_BLUE_COLORS.brand,
              letterSpacing: "0.08em",
              marginBottom: 4,
            }}
          >
            PARENT AT OFFICE COUNTER
          </div>
          <div
            style={{
              fontFamily: FONT_DEVANAGARI,
              fontSize: 34,
              fontWeight: 800,
              color: QT_BLUE_COLORS.ink,
              lineHeight: 1.25,
            }}
          >
            “साहब, मैंने तो फीस जमा कर दी थी!”
          </div>
        </div>
      </div>

      {/* Empty Receipt Outline + Flying Receipt Slip */}
      <div
        style={{
          position: "relative",
          marginTop: 58,
          width: 680,
          height: 360,
          opacity: slotPop,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Dashed Empty Slot left behind */}
        <div
          style={{
            width: 560,
            height: 290,
            borderRadius: 28,
            border: `4px dashed ${QT_BLUE_COLORS.danger}`,
            backgroundColor: "rgba(220, 38, 38, 0.06)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              fontFamily: FONT_LATIN,
              fontSize: 72,
              fontWeight: 800,
              color: QT_BLUE_COLORS.danger,
              scale: `${interpolate(qPop, [0, 1], [0.4, 1])}`,
              opacity: frame >= 158 ? 1 : 0.25,
            }}
          >
            ? ? ?
          </div>
          <div
            style={{
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: QT_BLUE_COLORS.danger,
              fontFamily: FONT_DEVANAGARI,
              fontSize: 26,
              fontWeight: 800,
              color: QT_BLUE_COLORS.white,
              opacity: frame >= 158 ? 1 : 0,
            }}
          >
            रसीद खो गई • कोई सबूत नहीं
          </div>
        </div>

        {/* Paper Receipt blowing away in the wind */}
        {receiptOpacity > 0.02 && (
          <div
            style={{
              position: "absolute",
              width: 520,
              height: 250,
              backgroundColor: "#FFFDF7",
              borderRadius: 22,
              border: "3px solid #94A3B8",
              boxShadow: "12px 16px 28px rgba(15, 23, 42, 0.18)",
              padding: "24px 32px",
              translate: `${receiptX}px ${receiptY}px`,
              rotate: `${receiptRot}deg`,
              opacity: receiptOpacity,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "2px dashed #CBD5E1",
                paddingBottom: 12,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_DEVANAGARI,
                  fontSize: 28,
                  fontWeight: 800,
                  color: QT_BLUE_COLORS.ink,
                }}
              >
                कच्ची फीस रसीद #408
              </span>
              <span
                style={{
                  fontFamily: FONT_LATIN,
                  fontSize: 26,
                  fontWeight: 800,
                  color: QT_BLUE_COLORS.brand,
                }}
              >
                ₹ 3,500
              </span>
            </div>
            <div
              style={{
                fontFamily: FONT_DEVANAGARI,
                fontSize: 24,
                fontWeight: 600,
                color: QT_BLUE_COLORS.muted,
              }}
            >
              हवा में उड़ती कागज़ी रसीद...
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
