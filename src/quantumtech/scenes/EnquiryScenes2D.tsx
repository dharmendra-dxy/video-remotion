import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ENTER, POP } from "../anim";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_BLUE_COLORS } from "../theme";

/**
 * Reel 5 Beat 2 (0:04 - 0:11): Enquiry page flips, name fades out,
 * student joins the school across the road.
 */
export const EnquiryPageFlip2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..210
  const { fps } = useVideoConfig();

  const cardEnter = spring({ frame, fps, config: ENTER });
  const flipDeg = interpolate(frame, [105, 155], [0, -170], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const walkAcross = interpolate(frame, [158, 224], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: QT_BLUE_COLORS.bgProblem,
        backgroundImage:
          "linear-gradient(rgba(29, 78, 216, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(29, 78, 216, 0.05) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Top: Flipping Enquiry Book */}
      <div
        style={{
          marginTop: 465,
          width: 780,
          height: 310,
          backgroundColor: "#FFFDF8",
          borderRadius: 24,
          border: `4px solid ${QT_BLUE_COLORS.brandDeep}`,
          boxShadow: "12px 14px 0px rgba(15, 23, 42, 0.14)",
          display: "flex",
          overflow: "hidden",
          scale: `${interpolate(cardEnter, [0, 1], [0.9, 1])}`,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: 28,
            borderRight: "3px solid #CBD5E1",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div
            style={{
              fontFamily: FONT_DEVANAGARI,
              fontSize: 26,
              fontWeight: 800,
              color: QT_BLUE_COLORS.brandDeep,
            }}
          >
            इंक्वायरी बुक — पन्ना #14
          </div>
          {["राहुल शर्मा (Class 5)", "अंकिता वर्मा (Class 8)", "विवेक गुप्ता (Class 3)"].map((n) => (
            <div
              key={n}
              style={{
                fontFamily: FONT_DEVANAGARI,
                fontSize: 22,
                fontWeight: 600,
                color: QT_BLUE_COLORS.muted,
                opacity: interpolate(frame, [30, 80], [1, 0.2], { extrapolateRight: "clamp" }),
              }}
            >
              {n}
            </div>
          ))}
        </div>

        <div style={{ flex: 1, position: "relative", padding: 28, backgroundColor: "#F8FAFC" }}>
          <div
            style={{
              fontFamily: FONT_DEVANAGARI,
              fontSize: 24,
              fontWeight: 800,
              color: QT_BLUE_COLORS.danger,
            }}
          >
            पन्ना पलट गया...
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: FONT_DEVANAGARI,
              fontSize: 22,
              fontWeight: 600,
              color: QT_BLUE_COLORS.muted,
            }}
          >
            कोई फ़ॉलो-अप कॉल नहीं!
          </div>

          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "#FFFDF8",
              borderLeft: "2px solid #CBD5E1",
              transformOrigin: "left center",
              transform: `perspective(900px) rotateY(${flipDeg}deg)`,
              backfaceVisibility: "hidden",
            }}
          />
        </div>
      </div>

      {/* Bottom: Across the road to rival school */}
      <div
        style={{
          marginTop: 46,
          width: 780,
          borderRadius: 28,
          backgroundColor: QT_BLUE_COLORS.white,
          border: `3px solid ${QT_BLUE_COLORS.danger}`,
          boxShadow: "10px 14px 0px rgba(15, 23, 42, 0.1)",
          padding: "28px 34px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: FONT_DEVANAGARI, fontSize: 26, fontWeight: 800, color: QT_BLUE_COLORS.muted }}>
            आपका स्कूल
          </div>
          <div style={{ fontFamily: FONT_LATIN, fontSize: 20, fontWeight: 700, color: QT_BLUE_COLORS.danger }}>
            NO CALL ✕
          </div>
        </div>

        <div style={{ flex: 1, margin: "0 24px", position: "relative", height: 48 }}>
          <div
            style={{
              position: "absolute",
              top: 22,
              left: 0,
              right: 0,
              height: 4,
              backgroundColor: "#CBD5E1",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 4,
              left: `${walkAcross * 56}%`,
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: QT_BLUE_COLORS.danger,
              fontFamily: FONT_LATIN,
              fontSize: 18,
              fontWeight: 800,
              color: "#FFFFFF",
              whiteSpace: "nowrap",
            }}
          >
            STUDENT →
          </div>
        </div>

        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: FONT_DEVANAGARI, fontSize: 26, fontWeight: 800, color: QT_BLUE_COLORS.brandDeep }}>
            सामने वाला स्कूल
          </div>
          <div style={{ fontFamily: FONT_LATIN, fontSize: 20, fontWeight: 800, color: QT_BLUE_COLORS.ok }}>
            ADMITTED ✓
          </div>
        </div>
      </div>
    </div>
  );
};

const inr = new Intl.NumberFormat("en-IN");

/**
 * Reel 5 Beat 3 (0:11 - 0:17): MoneyCounter2D counting 20 admissions x annual fees,
 * then turning danger red and dropping.
 */
export const MoneyLoss2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..180
  const { fps } = useVideoConfig();

  const countProg = interpolate(frame, [12, 98], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const isLost = frame >= 106;
  const dropY = isLost
    ? interpolate(frame, [106, 145], [0, 34], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.22, 1, 0.36, 1),
      })
    : 0;
  const stampPop = spring({ frame: Math.max(0, frame - 112), fps, config: POP });
  const amount = Math.round(480000 * countProg);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#EEF3FA",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          marginTop: 70,
          width: 820,
          borderRadius: 36,
          backgroundColor: QT_BLUE_COLORS.white,
          border: `4px solid ${isLost ? QT_BLUE_COLORS.danger : QT_BLUE_COLORS.brand}`,
          boxShadow: "14px 18px 0px rgba(15, 23, 42, 0.14)",
          padding: "48px 44px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          translate: `0px ${dropY}px`,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DEVANAGARI,
            fontSize: 30,
            fontWeight: 800,
            color: QT_BLUE_COLORS.muted,
            marginBottom: 14,
          }}
        >
          20 एडमिशन × ₹24,000 सालाना फीस
        </div>

        <div
          style={{
            fontFamily: FONT_LATIN,
            fontSize: 96,
            fontWeight: 800,
            color: isLost ? QT_BLUE_COLORS.danger : QT_BLUE_COLORS.brandDeep,
            fontVariantNumeric: "tabular-nums",
            lineHeight: 1.05,
          }}
        >
          {isLost ? "- " : ""}₹ {inr.format(amount)}
        </div>

        <div
          style={{
            marginTop: 28,
            scale: `${interpolate(stampPop, [0, 1], [0.5, 1])}`,
            opacity: isLost ? 1 : 0,
            padding: "14px 36px",
            borderRadius: 999,
            backgroundColor: QT_BLUE_COLORS.danger,
            fontFamily: FONT_DEVANAGARI,
            fontSize: 30,
            fontWeight: 800,
            color: "#FFFFFF",
          }}
        >
          हर साल चुपचाप इतना बड़ा नुकसान!
        </div>
      </div>
    </div>
  );
};

/**
 * Reel 5 Beat 4 Overlay: Enquiry Source Chips around the Today's Follow-ups 3D Phone.
 */
export const FollowupSourceChips2D: React.FC<{
  readonly chips: readonly string[];
}> = ({ chips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pos = [
    { x: 48, y: 470, sub: "Source Tracked" },
    { x: 742, y: 470, sub: "Source Tracked" },
    { x: 48, y: 1090, sub: "Source Tracked" },
    { x: 742, y: 1090, sub: "Source Tracked" },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {chips.map((label, idx) => {
        const p = pos[idx % pos.length];
        const delay = 100 + idx * 32;
        const sp = spring({ frame: Math.max(0, frame - delay), fps, config: POP });
        const opacity = interpolate(Math.max(0, frame - delay), [0, 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={label}
            style={{
              position: "absolute",
              left: p.x,
              top: p.y,
              opacity,
              scale: `${interpolate(sp, [0, 1], [0.4, 1])}`,
              padding: "12px 18px",
              borderRadius: 22,
              backgroundColor: QT_BLUE_COLORS.white,
              border: `2.5px solid ${QT_BLUE_COLORS.brand}`,
              boxShadow: "0 14px 32px rgba(29, 78, 216, 0.16)",
              minWidth: 244,
            }}
          >
            <div
              style={{
                fontFamily: `${FONT_DEVANAGARI}, ${FONT_LATIN}`,
                fontSize: 23,
                fontWeight: 800,
                color: QT_BLUE_COLORS.brandDeep,
              }}
            >
              ✓ {label}
            </div>
            <div
              style={{
                fontFamily: FONT_LATIN,
                fontSize: 18,
                fontWeight: 600,
                color: QT_BLUE_COLORS.accent,
              }}
            >
              {p.sub}
            </div>
          </div>
        );
      })}
    </div>
  );
};
