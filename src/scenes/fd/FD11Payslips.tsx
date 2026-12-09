import React from "react";
import {
  Img,
  Interactive,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../../font";
import { Act2Stepper } from "../../components/Act2Stepper";
import { DayMinuteCounter } from "../../components/DayMinuteCounter";
import { FlatAvatar } from "../../components/FlatAvatar";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../../theme";

const CLEAN_FIELDS = [
  { label: "Gross pay", val: "₹ 72,000", frame: 6 },
  { label: "Overtime", val: "₹ 5,400", frame: 14 },
  { label: "Reimbursements", val: "₹ 2,100", frame: 22 },
  { label: "PF · ESI · TDS", val: "− ₹ 8,900", frame: 30 },
  { label: "Net pay", val: "₹ 70,600 ✓", frame: 38 },
];

const FD11PayslipsInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const minuteVal = frame >= 100 ? "00:30" : "00:27";

  // Phase 1 (0..64): Exact mirror of Scene 5 centered payslip, snapping cleanly!
  // Phase 2 (64..120): Multiplies across 200-avatar grid!
  // Phase 3 (120..181): Employee phone self-service download + Empty manual inbox
  const isFanOut = frame >= 64 && frame < 122;
  const isPhoneCut = frame >= 122;

  const phonePop = spring({ frame: frame - 122, fps, config: { damping: 15, stiffness: 150 } });
  const downloaded = frame >= 146;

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
      <Act2Stepper activeStep={4} />
      <DayMinuteCounter mode="minute" minuteLabel={minuteVal} />

      {/* PHASE 1: Exact mirror of Scene 5 centered 560x600 Payslip */}
      {!isFanOut && !isPhoneCut && (
        <div
          style={{
            position: "relative",
            width: 560,
            height: 600,
            marginBottom: 40,
            borderRadius: 28,
            backgroundColor: TRUETYM_COLORS.forest,
            border: `4px solid ${TRUETYM_COLORS.lime}`,
            boxShadow: "0 28px 76px rgba(28, 78, 57, 0.28)",
            padding: "28px 34px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Img src={staticFile("truetym-logo.png")} style={{ width: 175, height: 36, objectFit: "contain" }} />
            <span style={{ backgroundColor: TRUETYM_COLORS.lime, color: TRUETYM_COLORS.forestDeep, padding: "6px 14px", borderRadius: 9999, fontFamily: "Manrope", fontWeight: 800, fontSize: 15 }}>
              200 / 200 READY
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {CLEAN_FIELDS.map((f) => {
              const p = spring({ frame: frame - f.frame, fps, config: { damping: 14, stiffness: 185 } });
              return (
                <div
                  key={f.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "14px 18px",
                    borderRadius: 14,
                    backgroundColor: "rgba(255,255,255,0.10)",
                    border: "2px solid rgba(141, 227, 43, 0.45)",
                    transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
                    opacity: interpolate(p, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
                  }}
                >
                  <span style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 20, color: "rgba(255,255,255,0.88)" }}>
                    {f.label}
                  </span>
                  <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.lime }}>
                    {f.val}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 17, color: TRUETYM_COLORS.lime, textAlign: "center" }}>
            ✓ Zero manual edits · Instant distribution
          </div>
        </div>
      )}

      {/* PHASE 2: Payslips fan out to 200-avatar grid (16 x 8 = 128 visible sweeping green) */}
      {isFanOut && (
        <div
          style={{
            width: 1560,
            backgroundColor: "#FFFFFF",
            border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
            borderRadius: 32,
            padding: "28px 34px",
            boxShadow: "0 24px 64px rgba(28, 78, 57, 0.14)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 28, color: TRUETYM_COLORS.forest }}>
              All 200 Employees · Payslips Delivered
            </span>
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.emerald }}>
              {Math.min(200, Math.round(interpolate(frame, [66, 114], [0, 200], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })))} / 200 ✓
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(16, 1fr)", gap: 10 }}>
            {Array.from({ length: 128 }, (_, idx) => {
              const paid = frame >= 66 + (idx % 16) * 2.2 + Math.floor(idx / 16) * 1.2;
              return (
                <div key={idx} style={{ display: "flex", justifyContent: "center" }}>
                  <FlatAvatar
                    size={54}
                    shirtColor={idx % 2 === 0 ? "#19A16F" : "#1C4E39"}
                    status={paid ? "green" : "neutral"}
                    badge={paid ? "check" : "none"}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PHASE 3: Employee downloads own payslip on phone + Empty manual email inbox */}
      {isPhoneCut && (
        <div style={{ display: "flex", alignItems: "center", gap: 90, transform: `scale(${phonePop})` }}>
          {/* Employee Phone */}
          <div
            style={{
              width: 380,
              height: 620,
              borderRadius: 46,
              backgroundColor: "#FFFFFF",
              border: `9px solid ${TRUETYM_COLORS.forest}`,
              boxShadow: "0 26px 70px rgba(28, 78, 57, 0.2)",
              padding: "28px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 24, color: TRUETYM_COLORS.forest }}>
              TrueTym Employee App
            </span>
            <div
              style={{
                width: "100%",
                borderRadius: 22,
                backgroundColor: TRUETYM_COLORS.mintBg,
                border: `2.5px solid ${TRUETYM_COLORS.emerald}`,
                padding: 20,
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.forest }}>
                October Payslip
              </div>
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 34, color: TRUETYM_COLORS.emerald, marginTop: 6 }}>
                ₹ 70,600
              </div>
            </div>
            <div
              style={{
                width: "100%",
                backgroundColor: downloaded ? TRUETYM_COLORS.forest : TRUETYM_COLORS.emerald,
                color: downloaded ? TRUETYM_COLORS.lime : "#FFFFFF",
                padding: "16px 20px",
                borderRadius: 18,
                textAlign: "center",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 20,
              }}
            >
              {downloaded ? "PDF Downloaded ✓" : "Tap to Download PDF"}
            </div>
          </div>

          {/* Empty Manual Email Inbox */}
          <div
            style={{
              width: 540,
              backgroundColor: "#FFFFFF",
              border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
              borderRadius: 30,
              padding: "36px 40px",
              boxShadow: "0 20px 56px rgba(28, 78, 57, 0.12)",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 26, color: TRUETYM_COLORS.forest }}>
              HR Sent-Mail Inbox
            </div>
            <div
              style={{
                backgroundColor: TRUETYM_COLORS.mintBg,
                border: `2px dashed ${TRUETYM_COLORS.emerald}`,
                borderRadius: 20,
                padding: "36px 24px",
                textAlign: "center",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 24,
                color: TRUETYM_COLORS.emerald,
              }}
            >
              0 Manual Emails Sent ✓
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 18, color: TRUETYM_COLORS.mutedInk }}>
              Employees self-serve their payslips directly from the app.
            </div>
          </div>
        </div>
      )}

      <SceneCaptionPill name="FD Scene 11 caption">
        Step 4 — Generate payslips · Self-service download
      </SceneCaptionPill>
    </div>
  );
};

export const FD11Payslips = Interactive.create({
  Component: FD11PayslipsInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
