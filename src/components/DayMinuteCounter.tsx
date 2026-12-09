import React from "react";
import { TRUETYM_COLORS } from "../theme";

type DayMinuteCounterProps = {
  readonly mode: "day" | "minute";
  readonly day?: number;
  readonly minuteLabel?: string;
  readonly nightMode?: boolean;
};

/**
 * Persistent top-right proof counter:
 * - Act 1: DAY 1 / 5 ... DAY 5 / 5 ticking upward in alert red
 * - Act 2: 00:00 -> 00:30 ticking in TrueTym green
 */
export const DayMinuteCounter: React.FC<DayMinuteCounterProps> = ({
  mode,
  day = 1,
  minuteLabel = "00:00",
  nightMode = false,
}) => {
  if (mode === "day") {
    return (
      <div
        style={{
          position: "absolute",
          top: 44,
          right: 64,
          zIndex: 50,
          backgroundColor: nightMode ? "#1F242D" : "#FFFFFF",
          border: "3px solid #DC2626",
          borderRadius: 20,
          padding: "12px 26px",
          boxShadow: "0 14px 36px rgba(220, 38, 38, 0.22)",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 9999,
            backgroundColor: "#DC2626",
          }}
        />
        <span
          style={{
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 32,
            letterSpacing: "0.04em",
            color: "#DC2626",
          }}
        >
          DAY {day} <span style={{ color: nightMode ? "#9CA3AF" : "#6B7280", fontSize: 24 }}>/ 5</span>
        </span>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        top: 44,
        right: 64,
        zIndex: 50,
        backgroundColor: TRUETYM_COLORS.forest,
        border: `3px solid ${TRUETYM_COLORS.lime}`,
        borderRadius: 20,
        padding: "12px 28px",
        boxShadow: "0 16px 40px rgba(28, 78, 57, 0.24)",
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: 9999,
          backgroundColor: TRUETYM_COLORS.lime,
        }}
      />
      <span
        style={{
          fontFamily: "Manrope",
          fontWeight: 800,
          fontSize: 34,
          letterSpacing: "0.04em",
          color: TRUETYM_COLORS.lime,
        }}
      >
        {minuteLabel}
      </span>
      <span
        style={{
          fontFamily: "Manrope",
          fontWeight: 700,
          fontSize: 18,
          color: "rgba(255,255,255,0.78)",
        }}
      >
        min
      </span>
    </div>
  );
};
