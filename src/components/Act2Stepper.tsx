import React from "react";
import { TRUETYM_COLORS } from "../theme";

type Act2StepperProps = {
  readonly activeStep: 1 | 2 | 3 | 4;
};

const STEPS = [
  { num: 1, label: "Initiate" },
  { num: 2, label: "Review" },
  { num: 3, label: "Run" },
  { num: 4, label: "Generate payslips" },
];

/**
 * Persistent 4-step horizontal stepper bar across the top of Act 2 (Scenes 8–11).
 */
export const Act2Stepper: React.FC<Act2StepperProps> = ({ activeStep }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 44,
        left: 64,
        zIndex: 50,
        backgroundColor: "#FFFFFF",
        border: `2.5px solid ${TRUETYM_COLORS.mintBorder}`,
        borderRadius: 22,
        padding: "12px 26px",
        boxShadow: "0 14px 36px rgba(28, 78, 57, 0.10)",
        display: "flex",
        alignItems: "center",
        gap: 18,
      }}
    >
      {STEPS.map((st, idx) => {
        const isDone = st.num < activeStep;
        const isActive = st.num === activeStep;
        return (
          <React.Fragment key={st.num}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9999,
                  backgroundColor: isActive
                    ? TRUETYM_COLORS.forest
                    : isDone
                      ? TRUETYM_COLORS.emerald
                      : TRUETYM_COLORS.mintBg,
                  border: `2px solid ${
                    isActive
                      ? TRUETYM_COLORS.lime
                      : isDone
                        ? TRUETYM_COLORS.emerald
                        : TRUETYM_COLORS.mintBorder
                  }`,
                  color: isActive
                    ? TRUETYM_COLORS.lime
                    : isDone
                      ? "#FFFFFF"
                      : TRUETYM_COLORS.mutedInk,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 17,
                }}
              >
                {isDone ? "✓" : st.num}
              </div>
              <span
                style={{
                  fontFamily: "Manrope",
                  fontWeight: isActive ? 800 : 700,
                  fontSize: 20,
                  color: isActive
                    ? TRUETYM_COLORS.forest
                    : isDone
                      ? TRUETYM_COLORS.emerald
                      : "#7A9989",
                  whiteSpace: "nowrap",
                }}
              >
                {st.label}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <div
                style={{
                  width: 28,
                  height: 3,
                  borderRadius: 9999,
                  backgroundColor: isDone
                    ? TRUETYM_COLORS.emerald
                    : TRUETYM_COLORS.mintBorder,
                }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
