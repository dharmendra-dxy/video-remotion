import React from "react";
import { TRUETYM_COLORS } from "../theme";

type AvatarStatus = "neutral" | "green" | "amber" | "forest";

type FlatAvatarProps = {
  readonly size?: number;
  readonly initials?: string;
  readonly hairColor?: string;
  readonly skinColor?: string;
  readonly shirtColor?: string;
  readonly status?: AvatarStatus;
  readonly badge?: "check" | "warn" | "none";
  readonly style?: React.CSSProperties;
};

export const FlatAvatar: React.FC<FlatAvatarProps> = ({
  size = 84,
  hairColor = "#1C4E39",
  skinColor = "#F5C6A5",
  shirtColor = "#19A16F",
  status = "neutral",
  badge = "none",
  style,
}) => {
  const ringColor =
    status === "green"
      ? TRUETYM_COLORS.emerald
      : status === "amber"
        ? TRUETYM_COLORS.amberWarn
        : status === "forest"
          ? TRUETYM_COLORS.forest
          : "#D5E5DC";

  const bgFill =
    status === "green"
      ? "#DCFCE7"
      : status === "amber"
        ? TRUETYM_COLORS.amberBg
        : "#F1F8F4";

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        borderRadius: 9999,
        backgroundColor: bgFill,
        border: `4px solid ${ringColor}`,
        boxShadow:
          status === "green"
            ? "0 10px 24px rgba(25, 161, 111, 0.25)"
            : status === "amber"
              ? "0 10px 24px rgba(245, 158, 11, 0.25)"
              : "0 8px 20px rgba(28, 78, 57, 0.12)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "visible",
        ...style,
      }}
    >
      <svg
        width={size * 0.86}
        height={size * 0.86}
        viewBox="0 0 80 80"
        style={{ borderRadius: 9999, overflow: "hidden" }}
      >
        {/* Shoulders */}
        <path
          d="M 14 82 C 14 58, 66 58, 66 82 Z"
          fill={shirtColor}
        />
        {/* Neck */}
        <rect x="34" y="46" width="12" height="14" rx="5" fill={skinColor} />
        {/* Hair back */}
        <circle cx="40" cy="31" r="18" fill={hairColor} />
        {/* Face */}
        <circle cx="40" cy="34" r="15" fill={skinColor} />
        {/* Hair fringe */}
        <path
          d="M 25 31 C 27 19, 53 19, 55 31 C 49 25, 31 25, 25 31 Z"
          fill={hairColor}
        />
        {/* Eyes */}
        <circle cx="34.5" cy="34.5" r="2" fill="#10281E" />
        <circle cx="45.5" cy="34.5" r="2" fill="#10281E" />
        {/* Smile */}
        <path
          d="M 35 41 Q 40 45 45 41"
          fill="none"
          stroke="#10281E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {badge !== "none" && (
        <div
          style={{
            position: "absolute",
            right: -6,
            bottom: -6,
            width: Math.round(size * 0.38),
            height: Math.round(size * 0.38),
            borderRadius: 9999,
            backgroundColor:
              badge === "check"
                ? TRUETYM_COLORS.emerald
                : TRUETYM_COLORS.amberWarn,
            border: "3px solid #FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
          }}
        >
          {badge === "check" ? (
            <svg width="62%" height="62%" viewBox="0 0 24 24">
              <path
                d="M 5 12.5 L 10 17.5 L 19 7"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg width="62%" height="62%" viewBox="0 0 24 24">
              <path
                d="M 12 7 L 12 13 M 12 17.5 L 12 17.6"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>
      )}
    </div>
  );
};
