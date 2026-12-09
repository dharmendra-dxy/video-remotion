import React from "react";
import {
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../../font";
import { Act2Stepper } from "../../components/Act2Stepper";
import { DayMinuteCounter } from "../../components/DayMinuteCounter";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../../theme";

const FULL_NOTE = "Approved weekend shift — Site A supervisor confirmed";

const FD09ReviewInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const minuteVal = frame >= 200 ? "00:11" : frame >= 100 ? "00:08" : "00:05";

  // 3 rows self-flag with amber badges (24, 48, 72)
  const flag1 = spring({ frame: frame - 24, fps, config: { damping: 14, stiffness: 165 } });
  const flag2 = spring({ frame: frame - 48, fps, config: { damping: 14, stiffness: 165 } });
  const flag3 = spring({ frame: frame - 72, fps, config: { damping: 14, stiffness: 165 } });

  // Auditable edit panel opens at 105f
  const drawerOpen = spring({ frame: frame - 105, fps, config: { damping: 16, stiffness: 145 } });
  const amountUpdated = frame >= 165;
  const noteChars = Math.floor(
    interpolate(frame, [182, 255], [0, FULL_NOTE.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const trailStamped = frame >= 266;
  const stampPop = spring({ frame: frame - 266, fps, config: { damping: 13, stiffness: 185 } });

  const flaggedRows = [
    { emp: "Kabir Sen", badge: "No OT policy", amt: "₹ 1,500", flag: flag1 },
    { emp: "Maya Rao", badge: "Hours above shift", amt: amountUpdated ? "₹ 2,400" : "₹ 1,800", flag: flag2, isSelected: true },
    { emp: "Zoya Khan", badge: "Reimbursement pending", amt: "₹ 1,250", flag: flag3 },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: TRUETYM_COLORS.mintBg,
        overflow: "hidden",
      }}
    >
      <Act2Stepper activeStep={2} />
      <DayMinuteCounter mode="minute" minuteLabel={minuteVal} />

      {/* Main Split: Left Review Table + Right Auditable Edit Panel */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 155,
          display: "grid",
          gridTemplateColumns: "1.18fr 0.82fr",
          gap: 32,
        }}
      >
        {/* Review Table with 3 Self-Flagged Amber Exceptions */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 30,
            border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
            boxShadow: "0 22px 60px rgba(28, 78, 57, 0.11)",
            padding: "28px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 28, color: TRUETYM_COLORS.forest }}>
              Payroll Exceptions (3 Flagged)
            </span>
            <span style={{ backgroundColor: TRUETYM_COLORS.amberBg, color: "#92400E", padding: "6px 16px", borderRadius: 9999, fontFamily: "Manrope", fontWeight: 800, fontSize: 16 }}>
              Review Queue
            </span>
          </div>

          {flaggedRows.map((row) => (
            <div
              key={row.emp}
              style={{
                borderRadius: 20,
                padding: "22px 24px",
                backgroundColor:
                  row.isSelected && frame >= 120
                    ? "#ECFDF5"
                    : TRUETYM_COLORS.mintBg,
                border: `3px solid ${
                  row.isSelected && frame >= 120
                    ? TRUETYM_COLORS.emerald
                    : TRUETYM_COLORS.mintBorder
                }`,
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 23, color: TRUETYM_COLORS.forest }}>
                  {row.emp}
                </span>

                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span
                    style={{
                      backgroundColor: TRUETYM_COLORS.amberBg,
                      border: `2px solid ${TRUETYM_COLORS.amberWarn}`,
                      color: "#92400E",
                      padding: "6px 16px",
                      borderRadius: 9999,
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 16,
                      transform: `scale(${row.flag})`,
                    }}
                  >
                    ⚠ {row.badge}
                  </span>
                  <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 24, color: TRUETYM_COLORS.forest }}>
                    {row.amt}
                  </span>
                </div>
              </div>

              {/* Audit trail stamp: edited · note added */}
              {row.isSelected && trailStamped && (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    alignSelf: "flex-start",
                    backgroundColor: TRUETYM_COLORS.forest,
                    color: TRUETYM_COLORS.lime,
                    padding: "6px 16px",
                    borderRadius: 9999,
                    fontFamily: "Manrope",
                    fontWeight: 800,
                    fontSize: 15,
                    transform: `scale(${stampPop})`,
                  }}
                >
                  <span>✓ edited · note added · by Priya</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Auditable Adjustment Drawer */}
        <div
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 30,
            border: `3px solid ${TRUETYM_COLORS.emerald}`,
            boxShadow: "0 24px 64px rgba(28, 78, 57, 0.14)",
            padding: "28px 32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            transform: `translateX(${interpolate(drawerOpen, [0, 1], [120, 0])}px)`,
            opacity: interpolate(drawerOpen, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 26, color: TRUETYM_COLORS.forest }}>
              Adjust Amount &amp; Audit Note
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 16, color: TRUETYM_COLORS.mutedInk, marginTop: 4 }}>
              Maya Rao · Hours above shift
            </div>

            {/* Editable Amount Field */}
            <div style={{ marginTop: 24 }}>
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 16, color: TRUETYM_COLORS.mutedInk, marginBottom: 8 }}>
                Overtime Adjustment
              </div>
              <div
                style={{
                  padding: "16px 20px",
                  borderRadius: 16,
                  backgroundColor: TRUETYM_COLORS.mintBg,
                  border: `3px solid ${amountUpdated ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder}`,
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 32,
                  color: TRUETYM_COLORS.forest,
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span>{amountUpdated ? "₹ 2,400" : "₹ 1,800"}</span>
                {amountUpdated && <span style={{ color: TRUETYM_COLORS.emerald, fontSize: 20 }}>Updated ✓</span>}
              </div>
            </div>

            {/* Typed Audit Note */}
            <div style={{ marginTop: 22 }}>
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 16, color: TRUETYM_COLORS.mutedInk, marginBottom: 8 }}>
                Required Audit Note
              </div>
              <div
                style={{
                  minHeight: 110,
                  padding: "16px 20px",
                  borderRadius: 16,
                  backgroundColor: "#FFFFFF",
                  border: `2.5px solid ${TRUETYM_COLORS.mintBorder}`,
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  fontSize: 20,
                  color: TRUETYM_COLORS.ink,
                }}
              >
                {FULL_NOTE.slice(0, noteChars)}
                {frame >= 215 && frame < 325 && <span style={{ color: TRUETYM_COLORS.emerald }}>|</span>}
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: trailStamped ? TRUETYM_COLORS.forest : TRUETYM_COLORS.emerald,
              color: trailStamped ? TRUETYM_COLORS.lime : "#FFFFFF",
              padding: "16px 24px",
              borderRadius: 18,
              textAlign: "center",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 20,
              marginTop: 20,
            }}
          >
            {trailStamped ? "Saved to Audit Log ✓" : "Save Change + Log Note"}
          </div>
        </div>
      </div>

      <SceneCaptionPill name="FD Scene 9 caption">
        Step 2 — Review payroll · Exceptions flagged, not buried · Every edit is logged
      </SceneCaptionPill>
    </div>
  );
};

export const FD09Review = Interactive.create({
  Component: FD09ReviewInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
