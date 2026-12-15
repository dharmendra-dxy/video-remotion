import React from "react";
import { Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ENTER, POP } from "../anim";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_BLUE_COLORS } from "../theme";

const CHIP_POSITIONS = [
  { x: 46, y: 470, sub: "हर क्लास सेट" },
  { x: 744, y: 470, sub: "तुरंत PDF रसीद" },
  { x: 46, y: 1090, sub: "1 सेकंड में लिस्ट" },
  { x: 734, y: 1090, sub: "ऑटो मैसेज भेजें" },
] as const;

const WHATSAPP_COUNT = 20;

/**
 * Beat 4 Overlay (0:17 - 0:25):
 * 1) 4 White & Blue Feature Chips orbiting the 3D Phone.
 * 2) 20 WhatsApp Reminder Bubbles bursting out from the phone on cue!
 */
export const FeesFeatureOverlay2D: React.FC<{
  readonly chips: readonly string[];
}> = ({ chips }) => {
  const frame = useCurrentFrame(); // 0..240
  const { fps } = useVideoConfig();

  // Burst 20 WhatsApp reminder bubbles starting at frame 208 (~24.6s "साथ में WhatsApp रिमाइंडर")
  const burstFrame = Math.max(0, frame - 208);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
      }}
    >
      {/* 4 Crisp White & Blue Feature Pills */}
      {chips.map((label, idx) => {
        const pos = CHIP_POSITIONS[idx % CHIP_POSITIONS.length];
        const delay = 18 + idx * 7;
        const sp = spring({
          frame: Math.max(0, frame - delay),
          fps,
          config: POP,
        });
        const bobY = Math.sin((frame + idx * 18) * 0.08) * 6;
        const opacity = interpolate(Math.max(0, frame - delay), [0, 4], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={label}
            style={{
              position: "absolute",
              left: pos.x,
              top: pos.y + bobY,
              opacity,
              scale: `${interpolate(sp, [0, 1], [0.4, 1])}`,
              padding: "12px 18px",
              borderRadius: 22,
              backgroundColor: QT_BLUE_COLORS.white,
              border: `2.5px solid ${QT_BLUE_COLORS.brand}`,
              boxShadow: "0 16px 34px rgba(29, 78, 216, 0.18)",
              display: "flex",
              alignItems: "center",
              gap: 10,
              minWidth: 245,
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 12,
                backgroundColor: QT_BLUE_COLORS.brand,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_LATIN,
                fontSize: 18,
                fontWeight: 800,
                color: QT_BLUE_COLORS.white,
                flexShrink: 0,
              }}
            >
              ✓
            </div>
            <div>
              <div
                style={{
                  fontFamily: `${FONT_DEVANAGARI}, ${FONT_LATIN}`,
                  fontSize: 24,
                  fontWeight: 800,
                  color: QT_BLUE_COLORS.brandDeep,
                }}
              >
                {label}
              </div>
              <div
                style={{
                  fontFamily: FONT_DEVANAGARI,
                  fontSize: 18,
                  fontWeight: 600,
                  color: QT_BLUE_COLORS.accent,
                }}
              >
                {pos.sub}
              </div>
            </div>
          </div>
        );
      })}

      {/* 20 WhatsApp Reminder Bubbles bursting out from phone center */}
      {frame >= 208 &&
        Array.from({ length: WHATSAPP_COUNT }).map((_, i) => {
          const stagger = i * 1.5;
          const t = Math.max(0, burstFrame - stagger);
          const prog = interpolate(t, [0, 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          });
          if (prog <= 0.01 || prog >= 0.99) return null;

          const angle =
            (i / WHATSAPP_COUNT) * Math.PI * 2 +
            (random(`wa-ang-${i}`) - 0.5) * 0.35;
          const dist = 160 + random(`wa-dist-${i}`) * 270;
          const dx = Math.cos(angle) * dist * prog;
          const dy = Math.sin(angle) * dist * 0.72 * prog;

          const opacity = interpolate(prog, [0, 0.18, 0.75, 1], [0, 1, 1, 0]);
          const scale = interpolate(prog, [0, 0.25, 1], [0.4, 1.05, 0.85]);

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 500 + dx,
                top: 860 + dy,
                translate: "-50% -50%",
                opacity,
                scale: `${scale}`,
                padding: "10px 18px",
                borderRadius: 999,
                backgroundColor: QT_BLUE_COLORS.ok,
                border: "2px solid #FFFFFF",
                boxShadow: "0 10px 24px rgba(22, 163, 74, 0.28)",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_LATIN,
                  fontSize: 18,
                  fontWeight: 800,
                  color: "#FFFFFF",
                }}
              >
                ✓ WhatsApp
              </span>
            </div>
          );
        })}
    </div>
  );
};

/**
 * Beat 5 Overlay (0:25 - 0:33): Trust line badge under the 3D QR -> Bank flow.
 */
export const QrFlowOverlay2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..240
  const { fps } = useVideoConfig();

  const isEliminated = frame >= 210;
  const badgePop = spring({
    frame: Math.max(0, frame - 210),
    fps,
    config: POP,
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 110,
        top: 1215,
        width: 860,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      {!isEliminated ? (
        <div
          style={{
            padding: "14px 28px",
            borderRadius: 20,
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            border: "2px solid #CBD5E1",
            fontFamily: FONT_DEVANAGARI,
            fontSize: 26,
            fontWeight: 700,
            color: QT_BLUE_COLORS.muted,
          }}
        >
          कोई बिचौलिया / वॉलेट? ✕ हटाया जा रहा है...
        </div>
      ) : (
        <div
          style={{
            scale: `${interpolate(badgePop, [0, 1], [0.65, 1])}`,
            padding: "18px 34px",
            borderRadius: 24,
            backgroundColor: QT_BLUE_COLORS.brandDeep,
            border: `2.5px solid ${QT_BLUE_COLORS.accentLight}`,
            boxShadow: "0 18px 40px rgba(29, 78, 216, 0.25)",
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              backgroundColor: QT_BLUE_COLORS.ok,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT_LATIN,
              fontSize: 20,
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            ✓
          </div>
          <span
            style={{
              fontFamily: FONT_DEVANAGARI,
              fontSize: 29,
              fontWeight: 800,
              color: "#FFFFFF",
            }}
          >
            बीच में कोई नहीं • 100% सीधा स्कूल बैंक खाते में
          </span>
        </div>
      )}
    </div>
  );
};

const inr = new Intl.NumberFormat("en-IN");

/**
 * Beat 6 (0:33 - 0:38): White & Blue Dashboard Stat Cards with smooth Indian
 * Rupee count-up (Collected / Pending / Staff Salary) over 3D parallax glass.
 */
export const FeesDashboard2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..150
  const { fps } = useVideoConfig();

  const countProgress = interpolate(frame, [8, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const collectedVal = Math.round(1248500 * countProgress);
  const pendingVal = Math.round(132000 * countProgress);
  const salaryVal = Math.round(385000 * countProgress);

  const cards = [
    {
      delay: 0,
      label: "कुल फीस जमा (COLLECTED)",
      amount: `₹ ${inr.format(collectedVal)}`,
      tag: "89% जमा • ऑटो लेजर अपडेट",
      accent: QT_BLUE_COLORS.brand,
      tagBg: "#DBEAFE",
    },
    {
      delay: 8,
      label: "बाकी फीस (PENDING)",
      amount: `₹ ${inr.format(pendingVal)}`,
      tag: "14 छात्र • 1 क्लिक रिमाइंडर",
      accent: QT_BLUE_COLORS.accent,
      tagBg: "#E0F2FE",
    },
    {
      delay: 16,
      label: "स्टाफ़ सैलरी (STAFF SALARY)",
      amount: `₹ ${inr.format(salaryVal)}`,
      tag: "100% PAID ✓ • पूरा हिसाब तैयार",
      accent: QT_BLUE_COLORS.ok,
      tagBg: "#DCFCE7",
    },
  ] as const;

  const footerEnter = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: ENTER,
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          marginTop: 465,
          width: 860,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {cards.map((c, idx) => {
          const sp = spring({
            frame: Math.max(0, frame - c.delay),
            fps,
            config: POP,
          });
          const opacity = interpolate(Math.max(0, frame - c.delay), [0, 5], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={idx}
              style={{
                opacity,
                translate: `0px ${interpolate(sp, [0, 1], [44, 0])}px`,
                scale: `${interpolate(sp, [0, 1], [0.92, 1])}`,
                backgroundColor: "rgba(255, 255, 255, 0.96)",
                borderRadius: 28,
                border: `2.5px solid ${c.accent}`,
                boxShadow: "0 18px 42px rgba(15, 45, 122, 0.14)",
                padding: "24px 32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: `${FONT_DEVANAGARI}, ${FONT_LATIN}`,
                    fontSize: 22,
                    fontWeight: 700,
                    color: QT_BLUE_COLORS.muted,
                    marginBottom: 6,
                  }}
                >
                  {c.label}
                </div>
                <div
                  style={{
                    fontFamily: FONT_LATIN,
                    fontSize: 52,
                    fontWeight: 800,
                    color: QT_BLUE_COLORS.brandDeep,
                    fontVariantNumeric: "tabular-nums",
                    lineHeight: 1.08,
                  }}
                >
                  {c.amount}
                </div>
              </div>

              <div
                style={{
                  padding: "12px 22px",
                  borderRadius: 18,
                  backgroundColor: c.tagBg,
                  fontFamily: `${FONT_DEVANAGARI}, ${FONT_LATIN}`,
                  fontSize: 22,
                  fontWeight: 800,
                  color: c.accent,
                }}
              >
                {c.tag}
              </div>
            </div>
          );
        })}

        {/* Practical owner reassurance banner */}
        <div
          style={{
            marginTop: 6,
            opacity: footerEnter,
            translate: `0px ${interpolate(footerEnter, [0, 1], [20, 0])}px`,
            alignSelf: "center",
            padding: "16px 34px",
            borderRadius: 999,
            backgroundColor: QT_BLUE_COLORS.brand,
            boxShadow: "0 14px 32px rgba(29, 78, 216, 0.25)",
            fontFamily: FONT_DEVANAGARI,
            fontSize: 26,
            fontWeight: 800,
            color: QT_BLUE_COLORS.white,
          }}
        >
          एकाउंटेंट छुट्टी पर हो, तब भी पूरा हिसाब आपके मोबाइल पर ✓
        </div>
      </div>
    </div>
  );
};
