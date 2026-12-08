import React from "react";
import {
  Easing,
  Img,
  Interactive,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../../font";
import { FlatAvatar } from "../../components/FlatAvatar";
import { MayaAvatar } from "../../components/MayaAvatar";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TimelineSpine } from "../../components/TimelineSpine";
import { TRUETYM_COLORS } from "../../theme";

const SHIRT_PALETTE = ["#19A16F", "#1C4E39", "#22C58B", "#15803D"];
const HAIR_PALETTE = ["#1C4E39", "#2D3748", "#173D2D", "#334155"];

const OE7PaydayInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..96): Timesheet origami fold -> Payslip
  const cardEnter = spring({ frame, fps, config: { damping: 16, stiffness: 140 } });
  const foldProgress = interpolate(frame, [34, 94], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const isPayslip = foldProgress >= 0.5;

  // Named badges pop: Earnings (102), Deductions (122), Declarations (142)
  const badges = [
    { label: "Earnings", val: "+ ₹ 92,000", frame: 102 },
    { label: "Deductions", val: "− ₹ 7,400", frame: 122 },
    { label: "Declarations", val: "80C Verified ✓", frame: 142 },
  ];

  // Run payroll button enters (166) and presses deeply at 212..230 ("One run for the whole team")
  const btnEnter = spring({ frame: frame - 166, fps, config: { damping: 15, stiffness: 155 } });
  const btnPress = interpolate(frame, [210, 218, 228], [1, 0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const payrollPressed = frame >= 218;
  const pressRipple = interpolate(frame, [218, 258], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Grid of 45 avatars sweeps green (224..295)
  const gridEnter = spring({ frame: frame - 220, fps, config: { damping: 16, stiffness: 130 } });

  // Single ₹ total locks in with thunk (278..315)
  const totalPop = spring({ frame: frame - 278, fps, config: { damping: 11, stiffness: 175 } });
  const totalCount = Math.round(
    interpolate(frame, [250, 294], [0, 2845000], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }),
  ).toLocaleString("en-IN");

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 45%, #EEFBF3 0%, #FFFFFF 72%)",
        }}
      />

      <TimelineSpine activeNode="payday" opacity={payrollPressed ? 0.25 : 0.65} />

      {/* LEFT: Origami Timesheet -> Payslip + Named Badges + Run Payroll Button */}
      <div
        style={{
          position: "absolute",
          left: 88,
          top: 95,
          width: 470,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          zIndex: 14,
        }}
      >
        {/* Origami folding card */}
        <div
          style={{
            width: 390,
            height: 410,
            perspective: foldProgress < 0.99 ? 1200 : undefined,
            transform: `scale(${interpolate(cardEnter, [0, 1], [0.78, 1])})`,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 28,
              backgroundColor: isPayslip ? TRUETYM_COLORS.forest : "#FFFFFF",
              border: `4px solid ${isPayslip ? TRUETYM_COLORS.lime : TRUETYM_COLORS.emerald}`,
              boxShadow: "0 24px 64px rgba(28, 78, 57, 0.2)",
              padding: 28,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transform:
                foldProgress < 0.99
                  ? `rotateY(${interpolate(foldProgress, [0, 0.5, 1], [0, 90, 0])}deg) rotateX(${interpolate(foldProgress, [0, 0.5, 1], [0, 18, 0])}deg)`
                  : undefined,
            }}
          >
            {!isPayslip ? (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 26, color: TRUETYM_COLORS.forest }}>
                    TIMESHEET
                  </span>
                  <span style={{ backgroundColor: TRUETYM_COLORS.mintSurface, color: TRUETYM_COLORS.emerald, padding: "6px 14px", borderRadius: 9999, fontFamily: "Manrope", fontWeight: 800, fontSize: 16 }}>
                    44.5 hrs ✓
                  </span>
                </div>
                {["Regular · 40.0h", "Overtime (1.5×) · 4.5h", "Approved Leave · 1d"].map((t) => (
                  <div
                    key={t}
                    style={{
                      padding: "14px 16px",
                      borderRadius: 14,
                      backgroundColor: TRUETYM_COLORS.mintBg,
                      fontFamily: "Manrope",
                      fontWeight: 700,
                      fontSize: 19,
                      color: TRUETYM_COLORS.forest,
                    }}
                  >
                    {t}
                  </div>
                ))}
                <div style={{ textAlign: "center", fontFamily: "Manrope", fontWeight: 800, fontSize: 17, color: TRUETYM_COLORS.mutedInk }}>
                  Payday Node Reached...
                </div>
              </>
            ) : (
              <>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Img src={staticFile("truetym-logo.png")} style={{ width: 155, height: 32, objectFit: "contain" }} />
                  <span style={{ backgroundColor: TRUETYM_COLORS.lime, color: TRUETYM_COLORS.forestDeep, padding: "5px 12px", borderRadius: 9999, fontFamily: "Manrope", fontWeight: 800, fontSize: 15 }}>
                    PAYSLIP
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, backgroundColor: "rgba(255,255,255,0.08)", padding: "12px 14px", borderRadius: 16 }}>
                  <MayaAvatar size={56} status="green" badge="check" />
                  <div>
                    <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 20, color: "#FFFFFF" }}>Maya</div>
                    <div style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 15, color: TRUETYM_COLORS.lime }}>Net Pay · ₹ 84,600</div>
                  </div>
                </div>
                <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 17, color: "rgba(255,255,255,0.82)", display: "flex", justifyContent: "space-between" }}>
                  <span>Overtime + Tax Auto-Applied</span>
                  <span style={{ color: TRUETYM_COLORS.lime }}>✓</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Named Badges: Earnings, Deductions, Declarations */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
          {badges.map((b) => {
            const bSpring = spring({ frame: frame - b.frame, fps, config: { damping: 14, stiffness: 170 } });
            return (
              <div
                key={b.label}
                style={{
                  backgroundColor: TRUETYM_COLORS.mintSurface,
                  border: `2.5px solid ${TRUETYM_COLORS.emerald}`,
                  borderRadius: 9999,
                  padding: "8px 18px",
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 17,
                  color: TRUETYM_COLORS.forest,
                  transform: `scale(${bSpring})`,
                  opacity: interpolate(bSpring, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
                }}
              >
                {b.label} · <span style={{ color: TRUETYM_COLORS.emerald }}>{b.val}</span>
              </div>
            );
          })}
        </div>

        {/* Hero "Run payroll" Button */}
        {frame >= 164 && (
          <div style={{ position: "relative", marginTop: 6 }}>
            {payrollPressed && (
              <div
                style={{
                  position: "absolute",
                  inset: -10,
                  borderRadius: 9999,
                  border: `5px solid ${TRUETYM_COLORS.lime}`,
                  transform: `scale(${interpolate(pressRipple, [0, 1], [1, 1.55])})`,
                  opacity: interpolate(pressRipple, [0, 1], [0.95, 0]),
                }}
              />
            )}
            <div
              style={{
                backgroundColor: payrollPressed ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.forest,
                color: payrollPressed ? "#FFFFFF" : TRUETYM_COLORS.lime,
                border: `4px solid ${TRUETYM_COLORS.lime}`,
                borderRadius: 9999,
                padding: "20px 52px",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 30,
                boxShadow: "0 20px 48px rgba(28, 78, 57, 0.30)",
                transform: `scale(${btnEnter * btnPress})`,
              }}
            >
              {payrollPressed ? "Payroll Disbursed ✓" : "Run payroll"}
            </div>
          </div>
        )}
      </div>

      {/* RIGHT: 45-Avatar Team Grid fanning out payslips + Single ₹ Total locking in */}
      {frame >= 218 && (
        <div
          style={{
            position: "absolute",
            right: 76,
            top: 96,
            width: 1180,
            display: "flex",
            flexDirection: "column",
            gap: 24,
            zIndex: 12,
            opacity: interpolate(gridEnter, [0, 0.25], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 34,
              border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
              boxShadow: "0 24px 64px rgba(28, 78, 57, 0.13)",
              padding: "28px 32px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 28, color: TRUETYM_COLORS.forest }}>
                45 Employees · One-Click Payday Run
              </span>
              <span style={{ backgroundColor: "#DCFCE7", color: TRUETYM_COLORS.forest, padding: "8px 18px", borderRadius: 9999, fontFamily: "Manrope", fontWeight: 800, fontSize: 18 }}>
                45 / 45 Payslips Sent ✓
              </span>
            </div>

            {/* 9 x 5 = 45 Avatars sweeping green */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(9, 1fr)",
                gap: 14,
              }}
            >
              {Array.from({ length: 45 }, (_, idx) => {
                const waveFrame = 226 + idx * 1.4;
                const paid = frame >= waveFrame;
                const pop = spring({
                  frame: frame - waveFrame,
                  fps,
                  config: { damping: 14, stiffness: 190 },
                });

                return (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      transform: `scale(${paid ? 0.92 + pop * 0.12 : 0.88})`,
                    }}
                  >
                    {idx === 0 ? (
                      <MayaAvatar
                        size={74}
                        status={paid ? "green" : "neutral"}
                        badge={paid ? "check" : "none"}
                      />
                    ) : (
                      <FlatAvatar
                        size={74}
                        shirtColor={SHIRT_PALETTE[idx % SHIRT_PALETTE.length]}
                        hairColor={HAIR_PALETTE[idx % HAIR_PALETTE.length]}
                        status={paid ? "green" : "neutral"}
                        badge={paid ? "check" : "none"}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Single ₹ Total locking in with satisfying thunk */}
          {frame >= 250 && (
            <div
              style={{
                alignSelf: "flex-end",
                backgroundColor: TRUETYM_COLORS.forest,
                border: `4px solid ${TRUETYM_COLORS.lime}`,
                borderRadius: 28,
                padding: "20px 44px",
                boxShadow: "0 24px 60px rgba(28, 78, 57, 0.30)",
                display: "flex",
                alignItems: "center",
                gap: 32,
                transform: `scale(${frame >= 278 ? interpolate(totalPop, [0, 0.5, 1], [1.14, 0.97, 1]) : 1})`,
              }}
            >
              <div>
                <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 16, color: "rgba(255,255,255,0.75)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  Total Team Payroll · Locked
                </div>
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 54, color: TRUETYM_COLORS.lime, letterSpacing: "-0.03em" }}>
                  ₹ {totalCount}
                </div>
              </div>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 9999,
                  backgroundColor: TRUETYM_COLORS.lime,
                  color: TRUETYM_COLORS.forestDeep,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 34,
                }}
              >
                ✓
              </div>
            </div>
          )}
        </div>
      )}

      <SceneCaptionPill name="OE Scene 7 caption">
        Attendance → Payroll · Run once. Everyone paid.
      </SceneCaptionPill>
    </div>
  );
};

export const OE7Payday = Interactive.create({
  Component: OE7PaydayInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
