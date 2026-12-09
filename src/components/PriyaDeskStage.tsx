import React from "react";
import { TRUETYM_COLORS } from "../theme";
import { PriyaCharacter } from "./PriyaAvatar";

type PriyaDeskStageProps = {
  readonly act: 1 | 2;
  readonly mood?: "focused" | "tired" | "stressed" | "relieved" | "happy";
  readonly nightLamp?: boolean;
  readonly laptopClosed?: boolean;
  readonly priyaWalkOffset?: number;
  readonly children?: React.ReactNode;
};

/**
 * Shared Desk + Chair + Priya anchor so Scene 6 -> Scene 7 (hard cut)
 * and Scene 12 (split screen) share identical framing.
 */
export const PriyaDeskStage: React.FC<PriyaDeskStageProps> = ({
  act,
  mood,
  nightLamp = false,
  laptopClosed = false,
  priyaWalkOffset = 0,
  children,
}) => {
  const deskColor = act === 1 ? "#4B5563" : TRUETYM_COLORS.forest;
  const legColor = act === 1 ? "#374151" : "#123526";

  return (
    <div
      style={{
        position: "relative",
        width: 1200,
        height: 680,
        marginTop: 70,
      }}
    >
      {/* 11 PM Desk Lamp in Act 1 night scenes */}
      {nightLamp && (
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 120,
            width: 380,
            height: 360,
            pointerEvents: "none",
          }}
        >
          {/* Warm lamp cone */}
          <svg
            width="380"
            height="360"
            viewBox="0 0 380 360"
            style={{ position: "absolute", inset: 0 }}
          >
            <polygon
              points="90,85 20,340 280,340"
              fill="rgba(253, 230, 138, 0.16)"
            />
            {/* Lamp stand & shade */}
            <path d="M 48 334 L 112 334" stroke="#6B7280" strokeWidth="10" strokeLinecap="round" />
            <path d="M 80 334 L 54 190 L 95 95" fill="none" stroke="#6B7280" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 62 96 L 122 96 L 136 62 L 76 62 Z" fill="#9CA3AF" />
            <ellipse cx="94" cy="98" rx="22" ry="7" fill="#FDE68A" />
          </svg>
        </div>
      )}

      {/* Priya centered at the desk */}
      <div
        style={{
          position: "absolute",
          left: 420 + priyaWalkOffset,
          top: 90,
          opacity: priyaWalkOffset > 260 ? Math.max(0, 1 - (priyaWalkOffset - 260) / 140) : 1,
        }}
      >
        <PriyaCharacter act={act} mood={mood} />
      </div>

      {/* Desk surface */}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 446,
          width: 980,
          height: 34,
          borderRadius: 17,
          backgroundColor: deskColor,
          boxShadow: "0 16px 36px rgba(0,0,0,0.16)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 170,
          top: 480,
          width: 24,
          height: 170,
          borderRadius: 8,
          backgroundColor: legColor,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 170,
          top: 480,
          width: 24,
          height: 170,
          borderRadius: 8,
          backgroundColor: legColor,
        }}
      />

      {/* Laptop on desk */}
      <div
        style={{
          position: "absolute",
          left: 500,
          top: laptopClosed ? 428 : 352,
          width: 200,
          height: laptopClosed ? 18 : 94,
          borderRadius: laptopClosed ? 8 : "12px 12px 4px 4px",
          backgroundColor: "#FFFFFF",
          border: `4px solid ${deskColor}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {!laptopClosed && (
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 9999,
              backgroundColor: act === 1 ? "#E5E7EB" : TRUETYM_COLORS.mintSurface,
              border: `3px solid ${act === 1 ? "#9CA3AF" : TRUETYM_COLORS.emerald}`,
            }}
          />
        )}
      </div>

      {children}
    </div>
  );
};
