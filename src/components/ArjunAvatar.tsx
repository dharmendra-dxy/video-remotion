import React from "react";
import { TRUETYM_COLORS } from "../theme";

type ArjunStatus = "neutral" | "green" | "grey" | "amber";
type ArjunMood = "ready" | "confused" | "waiting" | "happy";

type ArjunAvatarProps = {
  readonly size?: number;
  readonly status?: ArjunStatus;
  readonly mood?: ArjunMood;
  readonly badge?: "none" | "check" | "warn";
  readonly showNameTag?: boolean;
  readonly style?: React.CSSProperties;
};

/**
 * Consistent new-hire avatar "Arjun" (they/them) across the Onboarded Before Day One film.
 * Distinct silhouette from Maya (textured wavy crop, collared teal/sage knit, warm skin).
 */
export const ArjunAvatar: React.FC<ArjunAvatarProps> = ({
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

  const shirtColor = status === "grey" ? "#64748B" : "#0F766E";
  const collarColor = status === "grey" ? "#E2E8F0" : "#CCFBF1";
  const hairColor = status === "grey" ? "#1F2937" : "#143829";
  const skinColor = status === "grey" ? "#D6A888" : "#E8B58E";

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
              : "0 12px 28px rgba(28, 78, 57, 0.14)",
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
          {/* Overshirt / Knit */}
          <path d="M 14 104 C 14 68, 86 68, 86 104 Z" fill={shirtColor} />
          {/* Messenger bag strap */}
          <path
            d="M 26 73 L 58 104 L 68 104 L 35 71 Z"
            fill={status === "grey" ? "#374151" : TRUETYM_COLORS.forestDeep}
          />
          {/* Crisp Collar */}
          <path d="M 38 72 L 50 85 L 62 72 Z" fill={collarColor} />
          {/* Neck */}
          <rect x="43" y="59" width="14" height="16" rx="6" fill={skinColor} />
          {/* Ears */}
          <circle cx="29" cy="47" r="5" fill={skinColor} />
          <circle cx="71" cy="47" r="5" fill={skinColor} />
          {/* Hair Back / Volume */}
          <path
            d="M 25 46 C 24 20, 76 20, 75 46 C 74 34, 26 34, 25 46 Z"
            fill={hairColor}
          />
          {/* Face */}
          <ellipse cx="50" cy="46" rx="20" ry="22" fill={skinColor} />
          {/* Textured Wavy Top Hair */}
          <path
            d="M 28 41 C 29 21, 56 17, 71 29 C 74 34, 73 41, 70 43 C 62 32, 46 31, 36 37 C 32 39, 30 41, 28 41 Z"
            fill={hairColor}
          />
          {/* Eyebrows */}
          <line
            x1="36"
            y1={mood === "confused" ? 39 : 40}
            x2="44"
            y2={mood === "confused" ? 41 : 40}
            stroke={hairColor}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <line
            x1="56"
            y1={mood === "confused" ? 38 : 40}
            x2="64"
            y2={mood === "confused" ? 37 : 40}
            stroke={hairColor}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          {/* Eyes */}
          <circle cx="40" cy="45.5" r="2.5" fill="#10281E" />
          <circle cx="60" cy="45.5" r="2.5" fill="#10281E" />
          {/* Mouth */}
          {(mood === "happy" || mood === "ready") && (
            <path
              d="M 43 55 Q 50 61 57 55"
              fill="none"
              stroke="#10281E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}
          {mood === "waiting" && (
            <line
              x1="44"
              y1="56"
              x2="56"
              y2="56"
              stroke="#10281E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}
          {mood === "confused" && (
            <path
              d="M 44 57 Q 50 53 56 57"
              fill="none"
              stroke="#10281E"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}
        </svg>

        {badge !== "none" && (
          <div
            style={{
              position: "absolute",
              right: -4,
              bottom: -4,
              width: Math.round(size * 0.34),
              height: Math.round(size * 0.34),
              borderRadius: 9999,
              backgroundColor:
                badge === "check" ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.amberWarn,
              border: "3px solid #FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            }}
          >
            {badge === "check" ? (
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
          Arjun
        </div>
      )}
    </div>
  );
};
