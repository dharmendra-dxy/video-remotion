import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ENTER, POP } from "../anim";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_BLUE_COLORS } from "../theme";

/**
 * Reel 3 Beat 2 (0:04 - 0:11): Hand-written report card, white-ink smudge,
 * card tearing apart -> "1 गलती = पूरा कार्ड दोबारा".
 */
export const ManualMarksTear2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..210
  const { fps } = useVideoConfig();

  const cardEnter = spring({ frame, fps, config: ENTER });
  const filledRows = Math.min(4, Math.floor(frame / 20) + 1);
  const hasError = frame >= 112;
  const tear = interpolate(frame, [136, 192], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.32, 0, 0.22, 1),
  });

  const leftDx = -tear * 90;
  const rightDx = tear * 90;
  const rightDy = tear * 65;
  const rightRot = tear * 14;

  const subjects = [
    { name: "Hindi", marks: "78" },
    { name: "Maths", marks: "64" },
    { name: "Science", marks: "82" },
    { name: "Total", marks: hasError ? "214 ✕" : "224" },
  ];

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
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "relative",
          width: 780,
          height: 620,
          marginTop: 80,
          scale: `${interpolate(cardEnter, [0, 1], [0.88, 1])}`,
        }}
      >
        {/* Left half of report card */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: "inset(0 50% 0 0)",
            translate: `${leftDx}px 0px`,
            rotate: `${-tear * 6}deg`,
          }}
        >
          <ReportCardPaper subjects={subjects} filledRows={filledRows} hasError={hasError} />
        </div>

        {/* Right half tearing & dropping */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: "inset(0 0 0 50%)",
            translate: `${rightDx}px ${rightDy}px`,
            rotate: `${rightRot}deg`,
          }}
        >
          <ReportCardPaper subjects={subjects} filledRows={filledRows} hasError={hasError} />
        </div>

        {/* Red REPRINT Stamp */}
        {tear > 0.15 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "52%",
              translate: "-50% -50%",
              padding: "16px 36px",
              borderRadius: 20,
              backgroundColor: QT_BLUE_COLORS.danger,
              border: "4px solid #FFFFFF",
              boxShadow: "0 18px 40px rgba(220, 38, 38, 0.35)",
              fontFamily: FONT_DEVANAGARI,
              fontSize: 32,
              fontWeight: 800,
              color: QT_BLUE_COLORS.white,
              rotate: "-4deg",
            }}
          >
            1 गलती = पूरा कार्ड दोबारा!
          </div>
        )}
      </div>
    </div>
  );
};

const ReportCardPaper: React.FC<{
  readonly subjects: readonly { readonly name: string; readonly marks: string }[];
  readonly filledRows: number;
  readonly hasError: boolean;
}> = ({ subjects, filledRows, hasError }) => (
  <div
    style={{
      width: "100%",
      height: "100%",
      backgroundColor: "#FFFDF8",
      borderRadius: 28,
      border: `4px solid ${QT_BLUE_COLORS.brandDeep}`,
      boxShadow: "14px 16px 0px rgba(15, 23, 42, 0.14)",
      padding: "36px 42px",
      display: "flex",
      flexDirection: "column",
      gap: 22,
    }}
  >
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        borderBottom: "3px solid #CBD5E1",
        paddingBottom: 16,
      }}
    >
      <span
        style={{
          fontFamily: FONT_LATIN,
          fontSize: 30,
          fontWeight: 800,
          color: QT_BLUE_COLORS.brandDeep,
        }}
      >
        HANDWRITTEN REPORT CARD
      </span>
      <span
        style={{
          fontFamily: FONT_LATIN,
          fontSize: 24,
          fontWeight: 700,
          color: QT_BLUE_COLORS.muted,
        }}
      >
        #284 / 400
      </span>
    </div>

    {subjects.map((s, idx) => (
      <div
        key={s.name}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 24px",
          borderRadius: 16,
          backgroundColor: idx === 3 && hasError ? "#FEE2E2" : "#F1F5F9",
          border: `2px solid ${idx === 3 && hasError ? QT_BLUE_COLORS.danger : "#CBD5E1"}`,
        }}
      >
        <span
          style={{
            fontFamily: FONT_LATIN,
            fontSize: 30,
            fontWeight: 700,
            color: QT_BLUE_COLORS.ink,
          }}
        >
          {s.name}
        </span>
        <span
          style={{
            fontFamily: FONT_LATIN,
            fontSize: 34,
            fontWeight: 800,
            color:
              idx === 3 && hasError
                ? QT_BLUE_COLORS.danger
                : QT_BLUE_COLORS.brand,
          }}
        >
          {idx < filledRows ? s.marks : "..."}
        </span>
      </div>
    ))}

    {hasError && (
      <div
        style={{
          marginTop: 8,
          fontFamily: FONT_DEVANAGARI,
          fontSize: 26,
          fontWeight: 800,
          color: QT_BLUE_COLORS.danger,
          textAlign: "center",
        }}
      >
        व्हाइट-इंक धब्बा • टोटल ग़लत हो गया!
      </div>
    )}
  </div>
);

/**
 * Reel 3 Beat 3 (0:11 - 0:16): Queue of upset parents outside principal office.
 */
export const ParentLine2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..150
  const { fps } = useVideoConfig();

  const bubbles = [
    { delay: 42, text: "“सर, मेरे बच्चे के नंबर ग़लत जुड़े हैं!”", x: 96, y: 470 },
    { delay: 78, text: "“Hindi में 84 थे, टोटल में 74 लिखा है!”", x: 148, y: 690 },
    { delay: 110, text: "“रिपोर्ट कार्ड दोबारा कब मिलेगा?”", x: 108, y: 910 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#EDF2FA",
        backgroundImage:
          "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #DCE6F7 100%)",
      }}
    >
      {bubbles.map((b, i) => {
        const sp = spring({ frame: Math.max(0, frame - b.delay), fps, config: POP });
        const opacity = interpolate(Math.max(0, frame - b.delay), [0, 5], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: b.x,
              top: b.y,
              width: 820,
              opacity,
              scale: `${interpolate(sp, [0, 1], [0.75, 1])}`,
              backgroundColor: QT_BLUE_COLORS.white,
              borderRadius: 28,
              border: `3.5px solid ${i === 0 ? QT_BLUE_COLORS.danger : QT_BLUE_COLORS.brand}`,
              boxShadow: "10px 14px 0px rgba(15, 23, 42, 0.12)",
              padding: "24px 32px",
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 18,
                backgroundColor: i === 0 ? "#FEE2E2" : "#DBEAFE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_LATIN,
                fontSize: 30,
                fontWeight: 800,
                color: i === 0 ? QT_BLUE_COLORS.danger : QT_BLUE_COLORS.brand,
                flexShrink: 0,
              }}
            >
              !
            </div>
            <div
              style={{
                fontFamily: FONT_DEVANAGARI,
                fontSize: 32,
                fontWeight: 800,
                color: QT_BLUE_COLORS.ink,
              }}
            >
              {b.text}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/**
 * Reel 3 Beat 5 Overlay: 4 Snapping Exam Suite Chips around Parent Portal Phone.
 */
export const ExamChipsOverlay2D: React.FC<{
  readonly chips: readonly string[];
}> = ({ chips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const positions = [
    { x: 48, y: 470, sub: "तारीख़ और विषय" },
    { x: 742, y: 470, sub: "1 क्लिक डाउनलोड" },
    { x: 48, y: 1090, sub: "ऑटो रूम अलॉटमेंट" },
    { x: 734, y: 1090, sub: "सीधे फ़ोन पर" },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {chips.map((label, idx) => {
        const pos = positions[idx % positions.length];
        const delay = 6 + idx * 8;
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
              left: pos.x,
              top: pos.y,
              opacity,
              scale: `${interpolate(sp, [0, 1], [0.4, 1])}`,
              padding: "12px 18px",
              borderRadius: 22,
              backgroundColor: QT_BLUE_COLORS.white,
              border: `2.5px solid ${QT_BLUE_COLORS.brand}`,
              boxShadow: "0 16px 34px rgba(29, 78, 216, 0.18)",
              minWidth: 248,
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
                fontFamily: FONT_DEVANAGARI,
                fontSize: 18,
                fontWeight: 600,
                color: QT_BLUE_COLORS.accent,
              }}
            >
              {pos.sub}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/**
 * Reel 3 Beat 6 (0:33 - 0:36.2): Punchline clock 11:00 PM -> 11:30 PM.
 */
export const ClockPunchline2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..96
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame, fps, config: POP });
  const sweep = interpolate(frame, [6, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const mins = Math.round(sweep * 30);
  const minuteDeg = sweep * 180;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: QT_BLUE_COLORS.bgSoftBlue,
        backgroundImage:
          "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #DBEAFE 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          marginTop: 80,
          width: 760,
          borderRadius: 36,
          backgroundColor: QT_BLUE_COLORS.white,
          border: `3.5px solid ${QT_BLUE_COLORS.brand}`,
          boxShadow: "0 24px 60px rgba(29, 78, 216, 0.2)",
          padding: "46px 40px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
          scale: `${interpolate(cardPop, [0, 1], [0.8, 1])}`,
        }}
      >
        <svg width={180} height={180} viewBox="0 0 180 180">
          <circle
            cx={90}
            cy={90}
            r={80}
            fill="#EFF6FF"
            stroke={QT_BLUE_COLORS.brand}
            strokeWidth={8}
          />
          <line
            x1={90}
            y1={90}
            x2={90}
            y2={42}
            stroke={QT_BLUE_COLORS.brandDeep}
            strokeWidth={8}
            strokeLinecap="round"
            transform={`rotate(${330 + sweep * 15} 90 90)`}
          />
          <line
            x1={90}
            y1={90}
            x2={90}
            y2={28}
            stroke={QT_BLUE_COLORS.accent}
            strokeWidth={6}
            strokeLinecap="round"
            transform={`rotate(${minuteDeg} 90 90)`}
          />
          <circle cx={90} cy={90} r={7} fill={QT_BLUE_COLORS.brandDeep} />
        </svg>

        <div
          style={{
            fontFamily: FONT_LATIN,
            fontSize: 64,
            fontWeight: 800,
            color: QT_BLUE_COLORS.brandDeep,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          11:{String(mins).padStart(2, "0")} PM
        </div>

        <div
          style={{
            padding: "14px 34px",
            borderRadius: 999,
            backgroundColor: QT_BLUE_COLORS.brand,
            fontFamily: FONT_DEVANAGARI,
            fontSize: 30,
            fontWeight: 800,
            color: QT_BLUE_COLORS.white,
          }}
        >
          पूरी रात का काम → आधे घंटे में ✓
        </div>
      </div>
    </div>
  );
};
