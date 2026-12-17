import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ENTER, POP } from "../anim";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_BLUE_COLORS } from "../theme";

const SEVEN_FILES = [
  "1. एडमिशन फाइल",
  "2. हाज़िरी रजिस्टर",
  "3. फीस बुक",
  "4. TC रजिस्टर",
  "5. स्टाफ़ सैलरी",
  "6. छुट्टी रिकॉर्ड",
  "7. इंक्वायरी बुक",
] as const;

/**
 * Reel 4 Beat 2 (0:05 - 0:14): Almirah doors open, 7 files scatter with moisture
 * & termite holes, stamped "फाइल मिल नहीं रही".
 */
export const AlmirahTermites2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..270
  const { fps } = useVideoConfig();

  const doorOpen = interpolate(frame, [6, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const stampPop = spring({ frame: Math.max(0, frame - 188), fps, config: POP });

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
          height: 700,
          marginTop: 80,
          borderRadius: 30,
          backgroundColor: "#CBD5E1",
          border: `8px solid ${QT_BLUE_COLORS.brandDeep}`,
          boxShadow: "16px 18px 0px rgba(15, 23, 42, 0.16)",
          padding: 34,
          overflow: "hidden",
        }}
      >
        {/* 7 Falling File Folders inside Almirah */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {SEVEN_FILES.map((label, idx) => {
            const delay = 14 + idx * 14;
            const sp = spring({ frame: Math.max(0, frame - delay), fps, config: POP });
            const tilt = (idx % 2 === 0 ? -1 : 1) * (1.5 + (idx % 3));

            return (
              <div
                key={label}
                style={{
                  opacity: interpolate(sp, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
                  translate: `${interpolate(sp, [0, 1], [-80, 0])}px 0px`,
                  rotate: `${tilt}deg`,
                  backgroundColor: QT_BLUE_COLORS.white,
                  borderRadius: 16,
                  border: `2.5px solid ${idx >= 4 ? QT_BLUE_COLORS.danger : QT_BLUE_COLORS.brand}`,
                  padding: "14px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  boxShadow: "6px 6px 0px rgba(15, 23, 42, 0.08)",
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_DEVANAGARI,
                    fontSize: 27,
                    fontWeight: 800,
                    color: QT_BLUE_COLORS.ink,
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    fontFamily: FONT_DEVANAGARI,
                    fontSize: 20,
                    fontWeight: 800,
                    color: QT_BLUE_COLORS.danger,
                    backgroundColor: "#FEE2E2",
                    padding: "6px 14px",
                    borderRadius: 10,
                  }}
                >
                  {idx % 2 === 0 ? "नमी / दाग" : "दीमक छेद"}
                </span>
              </div>
            );
          })}
        </div>

        {/* Left & Right Almirah Doors sliding open */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "50%",
            height: "100%",
            backgroundColor: "#64748B",
            borderRight: "4px solid #1E293B",
            translate: `${-doorOpen * 390}px 0px`,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: "50%",
            height: "100%",
            backgroundColor: "#475569",
            borderLeft: "4px solid #1E293B",
            translate: `${doorOpen * 390}px 0px`,
            pointerEvents: "none",
          }}
        />

        {/* Missing File Stamp */}
        {frame >= 188 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "52%",
              translate: "-50% -50%",
              scale: `${interpolate(stampPop, [0, 1], [0.4, 1])}`,
              padding: "16px 34px",
              borderRadius: 20,
              backgroundColor: QT_BLUE_COLORS.danger,
              border: "4px solid #FFFFFF",
              boxShadow: "0 18px 42px rgba(220, 38, 38, 0.35)",
              fontFamily: FONT_DEVANAGARI,
              fontSize: 32,
              fontWeight: 800,
              color: "#FFFFFF",
              rotate: "-4deg",
            }}
          >
            “वो फाइल मिल नहीं रही ✕”
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Reel 4 Beat 3 (0:14 - 0:20): Departing accountant walking out the door with ledger.
 */
export const AccountantWalkout2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..180
  const { fps } = useVideoConfig();

  const walk = interpolate(frame, [12, 135], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.8, 0.35, 1),
  });
  const alertPop = spring({ frame: Math.max(0, frame - 64), fps, config: POP });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#E8EFF8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "relative",
          width: 820,
          height: 620,
          marginTop: 70,
          borderRadius: 34,
          backgroundColor: QT_BLUE_COLORS.white,
          border: `3.5px solid ${QT_BLUE_COLORS.brandDeep}`,
          boxShadow: "14px 18px 0px rgba(15, 23, 42, 0.14)",
          padding: 40,
          overflow: "hidden",
        }}
      >
        {/* Office Doorway on Right */}
        <div
          style={{
            position: "absolute",
            right: 54,
            bottom: 40,
            width: 240,
            height: 440,
            borderRadius: "24px 24px 0 0",
            backgroundColor: "#DBEAFE",
            border: `4px solid ${QT_BLUE_COLORS.brand}`,
          }}
        />

        {/* Silhouette walking out carrying ledger */}
        <div
          style={{
            position: "absolute",
            left: interpolate(walk, [0, 1], [240, 560]),
            bottom: 42,
            opacity: interpolate(walk, [0.75, 1], [1, 0.18], { extrapolateLeft: "clamp" }),
          }}
        >
          <svg width={180} height={320} viewBox="0 0 180 320">
            <circle cx={90} cy={46} r={30} fill={QT_BLUE_COLORS.brandDeep} />
            <path d="M52 90 C52 78, 128 78, 128 90 L138 205 L112 205 L108 308 L88 308 L86 210 L74 210 L70 308 L50 308 L44 205 Z" fill={QT_BLUE_COLORS.brandDeep} />
            {/* Carried Ledger Box */}
            <rect x={118} y={136} width={54} height={68} rx={8} fill={QT_BLUE_COLORS.danger} />
          </svg>
        </div>

        {/* Left behind half-empty desk register */}
        <div
          style={{
            position: "absolute",
            left: 52,
            bottom: 60,
            width: 340,
            borderRadius: 22,
            backgroundColor: "#FEF2F2",
            border: `3px solid ${QT_BLUE_COLORS.danger}`,
            padding: "24px 28px",
          }}
        >
          <div
            style={{
              fontFamily: FONT_DEVANAGARI,
              fontSize: 30,
              fontWeight: 800,
              color: QT_BLUE_COLORS.danger,
              marginBottom: 8,
            }}
          >
            अधूरा हिसाब पीछे छूटा
          </div>
          <div
            style={{
              fontFamily: FONT_DEVANAGARI,
              fontSize: 22,
              fontWeight: 600,
              color: QT_BLUE_COLORS.muted,
            }}
          >
            50% रिकॉर्ड आदमी के साथ चला गया
          </div>
        </div>

        {/* Top Warning Tag */}
        <div
          style={{
            scale: `${interpolate(alertPop, [0, 1], [0.7, 1])}`,
            opacity: frame >= 64 ? 1 : 0,
            display: "inline-block",
            padding: "12px 28px",
            borderRadius: 999,
            backgroundColor: QT_BLUE_COLORS.danger,
            fontFamily: FONT_LATIN,
            fontSize: 22,
            fontWeight: 800,
            color: "#FFFFFF",
          }}
        >
          PERSON DEPENDENT RISK ✕
        </div>
      </div>
    </div>
  );
};

/**
 * Reel 4 Beat 4 Overlay: 6 module pills around phone, then Excel Data Import card.
 */
export const AllInOneOverlay2D: React.FC<{
  readonly chips: readonly string[];
}> = ({ chips }) => {
  const frame = useCurrentFrame(); // 0..360
  const { fps } = useVideoConfig();

  const isExcelPhase = frame >= 186;
  const excelEnter = spring({ frame: Math.max(0, frame - 188), fps, config: POP });
  const uploadPct = Math.round(
    interpolate(frame, [196, 268], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    }),
  );

  const chipPos = [
    { x: 46, y: 465 },
    { x: 750, y: 465 },
    { x: 46, y: 775 },
    { x: 750, y: 775 },
    { x: 46, y: 1090 },
    { x: 750, y: 1090 },
  ];

  if (isExcelPhase) {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            marginTop: 70,
            width: 820,
            borderRadius: 32,
            backgroundColor: "rgba(255, 255, 255, 0.97)",
            border: `3px solid ${QT_BLUE_COLORS.brand}`,
            boxShadow: "0 24px 56px rgba(29, 78, 216, 0.22)",
            padding: "40px 42px",
            scale: `${interpolate(excelEnter, [0, 1], [0.8, 1])}`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_LATIN,
              fontSize: 22,
              fontWeight: 800,
              color: QT_BLUE_COLORS.brand,
              letterSpacing: "0.08em",
              marginBottom: 10,
            }}
          >
            1-CLICK EXCEL DATA MIGRATION
          </div>
          <div
            style={{
              fontFamily: FONT_DEVANAGARI,
              fontSize: 38,
              fontWeight: 800,
              color: QT_BLUE_COLORS.brandDeep,
              marginBottom: 24,
            }}
          >
            पुराना डेटा एक Excel फ़ाइल से अंदर ✓
          </div>

          {/* Progress Bar */}
          <div
            style={{
              width: "100%",
              height: 32,
              borderRadius: 16,
              backgroundColor: "#DBEAFE",
              overflow: "hidden",
              marginBottom: 18,
            }}
          >
            <div
              style={{
                width: `${uploadPct}%`,
                height: "100%",
                backgroundColor: uploadPct === 100 ? QT_BLUE_COLORS.ok : QT_BLUE_COLORS.brand,
              }}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span
              style={{
                fontFamily: FONT_LATIN,
                fontSize: 24,
                fontWeight: 700,
                color: QT_BLUE_COLORS.muted,
              }}
            >
              School_Records_All.xlsx
            </span>
            <span
              style={{
                fontFamily: FONT_LATIN,
                fontSize: 26,
                fontWeight: 800,
                color: uploadPct === 100 ? QT_BLUE_COLORS.ok : QT_BLUE_COLORS.brand,
              }}
            >
              {uploadPct}% {uploadPct === 100 ? "IMPORTED ✓" : ""}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {chips.map((label, idx) => {
        const pos = chipPos[idx % chipPos.length];
        const delay = 14 + idx * 7;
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
              padding: "14px 22px",
              borderRadius: 22,
              backgroundColor: QT_BLUE_COLORS.white,
              border: `2.5px solid ${QT_BLUE_COLORS.brand}`,
              boxShadow: "0 14px 30px rgba(29, 78, 216, 0.16)",
              minWidth: 236,
              textAlign: "center",
              fontFamily: `${FONT_DEVANAGARI}, ${FONT_LATIN}`,
              fontSize: 25,
              fontWeight: 800,
              color: QT_BLUE_COLORS.brandDeep,
            }}
          >
            ✓ {label}
          </div>
        );
      })}
    </div>
  );
};

/**
 * Reel 4 Beat 5 Overlay: Audit Log rows ticking in below the 3D Security Shield.
 */
export const AuditLogOverlay2D: React.FC = () => {
  const frame = useCurrentFrame(); // 0..210
  const { fps } = useVideoConfig();

  const rows = [
    { delay: 8, time: "10:14 AM", who: "Accountant", act: "Receipt #412 Created (₹4,200)" },
    { delay: 24, time: "11:05 AM", who: "Principal", act: "Class 9 Marks Locked ✓" },
    { delay: 40, time: "05:00 PM", who: "Auto System", act: "Daily Cloud Backup Complete ✓" },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: 110,
        top: 985,
        width: 860,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        pointerEvents: "none",
      }}
    >
      {rows.map((r, i) => {
        const sp = spring({ frame: Math.max(0, frame - r.delay), fps, config: ENTER });
        return (
          <div
            key={i}
            style={{
              opacity: sp,
              translate: `0px ${interpolate(sp, [0, 1], [24, 0])}px`,
              backgroundColor: "rgba(255, 255, 255, 0.96)",
              borderRadius: 20,
              border: `2px solid ${QT_BLUE_COLORS.brand}`,
              boxShadow: "0 12px 28px rgba(29, 78, 216, 0.14)",
              padding: "16px 24px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: 10,
                  backgroundColor: "#DBEAFE",
                  fontFamily: FONT_LATIN,
                  fontSize: 18,
                  fontWeight: 800,
                  color: QT_BLUE_COLORS.brand,
                }}
              >
                {r.time}
              </span>
              <span
                style={{
                  fontFamily: FONT_LATIN,
                  fontSize: 22,
                  fontWeight: 800,
                  color: QT_BLUE_COLORS.brandDeep,
                }}
              >
                {r.who}
              </span>
            </div>
            <span
              style={{
                fontFamily: FONT_LATIN,
                fontSize: 21,
                fontWeight: 700,
                color: QT_BLUE_COLORS.ok,
              }}
            >
              {r.act}
            </span>
          </div>
        );
      })}
    </div>
  );
};
