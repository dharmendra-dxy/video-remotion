import React from "react";
import { TRUETYM_COLORS } from "../theme";

type MayaStatus = "neutral" | "green" | "grey" | "amber";
type MayaMood = "neutral" | "curious" | "happy" | "overwhelmed";

type MayaAvatarProps = {
  readonly size?: number;
  readonly status?: MayaStatus;
  readonly mood?: MayaMood;
  readonly badge?: "none" | "check";
  readonly showNameTag?: boolean;
  readonly style?: React.CSSProperties;
};

/**
 * Consistent lead character "Maya" (they/them) used across all 120 seconds of
 * the One Employee End-to-End film.
 */
export const MayaAvatar: React.FC<MayaAvatarProps> = ({
  size = 110,
  status = "neutral",
  mood = "happy",
  badge = "none",
  showNameTag = false,
  style,
}) => {
  const ringColor =
    status === "green"
      ? TRUETYM_COLORS.emerald
      : status === "amber"
        ? TRUETYM_COLORS.amberWarn
        : status === "grey"
          ? "#94A3B8"
          : TRUETYM_COLORS.forest;

  const bgFill =
    status === "green"
      ? "#DCFCE7"
      : status === "amber"
        ? TRUETYM_COLORS.amberBg
        : status === "grey"
          ? "#F1F5F9"
          : "#E8F8F0";

  const sweaterColor =
    status === "grey" ? "#64748B" : TRUETYM_COLORS.emerald;

  return (
    <div
      style={{
        position: "relative",
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          borderRadius: 9999,
          backgroundColor: bgFill,
          border: `${Math.max(3, Math.round(size * 0.045))}px solid ${ringColor}`,
          boxShadow:
            status === "green"
              ? "0 14px 32px rgba(25, 161, 111, 0.28)"
              : "0 12px 28px rgba(28, 78, 57, 0.16)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "visible",
        }}
      >
        <svg
          width={size * 0.9}
          height={size * 0.9}
          viewBox="0 0 100 100"
          style={{ borderRadius: 9999, overflow: "hidden" }}
        >
          {/* Sweater & Crisp Collar */}
          <path d="M 16 104 C 16 70, 84 70, 84 104 Z" fill={sweaterColor} />
          <path d="M 38 72 L 50 86 L 62 72 Z" fill="#FFFFFF" />
          {/* Neck */}
          <rect x="43" y="59" width="14" height="16" rx="6" fill="#E8B088" />
          {/* Signature Short Asymmetric Bob (Back) */}
          <path
            d="M 24 44 C 24 16, 76 16, 76 44 L 78 62 C 68 66, 32 66, 22 62 Z"
            fill="#143829"
          />
          {/* Ears */}
          <circle cx="29" cy="46" r="5" fill="#E8B088" />
          <circle cx="71" cy="46" r="5" fill="#E8B088" />
          {/* Face */}
          <ellipse cx="50" cy="44" rx="20" ry="22" fill="#F0BD96" />
          {/* Side-swept Bangs */}
          <path
            d="M 29 39 C 31 21, 69 20, 71 39 C 61 29, 44 33, 29 39 Z"
            fill="#143829"
          />
          {/* Subtle hair highlight */}
          <path
            d="M 38 25 Q 50 22 61 26"
            fill="none"
            stroke="#2D6A4F"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Signature Glasses */}
          <rect
            x="33.5"
            y="38.5"
            width="13"
            height="10"
            rx="3.5"
            fill="rgba(255,255,255,0.22)"
            stroke="#143829"
            strokeWidth="2.2"
          />
          <rect
            x="53.5"
            y="38.5"
            width="13"
            height="10"
            rx="3.5"
            fill="rgba(255,255,255,0.22)"
            stroke="#143829"
            strokeWidth="2.2"
          />
          <line x1="46.5" y1="43" x2="53.5" y2="43" stroke="#143829" strokeWidth="2.2" />
          {/* Eyes */}
          <circle cx="40" cy="43.5" r={mood === "overwhelmed" ? 2.8 : 2.2} fill="#10281E" />
          <circle cx="60" cy="43.5" r={mood === "overwhelmed" ? 2.8 : 2.2} fill="#10281E" />
          {/* Mouth */}
          {mood === "happy" && (
            <path
              d="M 43 53 Q 50 59 57 53"
              fill="none"
              stroke="#10281E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}
          {mood === "neutral" && (
            <line
              x1="44"
              y1="54"
              x2="56"
              y2="54"
              stroke="#10281E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}
          {mood === "curious" && (
            <circle cx="50" cy="54.5" r="2.8" fill="#10281E" />
          )}
          {mood === "overwhelmed" && (
            <path
              d="M 43 56 Q 50 51 57 56"
              fill="none"
              stroke="#10281E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}
        </svg>

        {badge === "check" && (
          <div
            style={{
              position: "absolute",
              right: -4,
              bottom: -4,
              width: Math.round(size * 0.34),
              height: Math.round(size * 0.34),
              borderRadius: 9999,
              backgroundColor: TRUETYM_COLORS.emerald,
              border: "3px solid #FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 10px rgba(25,161,111,0.35)",
            }}
          >
            <svg width="62%" height="62%" viewBox="0 0 24 24">
              <path
                d="M 5 12.5 L 10 17.5 L 19 7"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>

      {showNameTag && (
        <div
          style={{
            marginTop: 8,
            backgroundColor: TRUETYM_COLORS.forest,
            color: TRUETYM_COLORS.lime,
            padding: "4px 14px",
            borderRadius: 9999,
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 16,
            boxShadow: "0 6px 14px rgba(28, 78, 57, 0.2)",
          }}
        >
          Maya
        </div>
      )}
    </div>
  );
};
