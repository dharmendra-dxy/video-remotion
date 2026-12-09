import React from "react";
import { TRUETYM_COLORS } from "../theme";

type ArjunWalkerProps = {
  readonly propType?: "none" | "clipboard" | "phone";
  readonly mood?: "ready" | "confused" | "waiting" | "happy";
  readonly desaturated?: boolean;
  readonly stridePhase?: number;
  readonly scale?: number;
  readonly style?: React.CSSProperties;
};

/**
 * Full-character walking figure for Arjun (they/them), shared identically
 * between Scene 1 (grey paperwork + clipboard) and Scene 6 (Day 1 match-cut + phone).
 */
export const ArjunWalker: React.FC<ArjunWalkerProps> = ({
  propType = "none",
  mood = "ready",
  desaturated = false,
  stridePhase = 0,
  scale = 1,
  style,
}) => {
  const shirt = desaturated ? "#64748B" : "#0F766E";
  const pants = desaturated ? "#374151" : TRUETYM_COLORS.forestDeep;
  const bagBody = desaturated ? "#4B5563" : TRUETYM_COLORS.forest;
  const bagStrap = desaturated ? "#1F2937" : "#123526";
  const hair = desaturated ? "#1F2937" : "#143829";
  const skin = desaturated ? "#D6A888" : "#E8B58E";
  const shoe = desaturated ? "#1F2937" : "#10281E";

  const legSwing = Math.sin(stridePhase) * 14;
  const bob = Math.abs(Math.sin(stridePhase)) * -5;

  return (
    <svg
      width={340 * scale}
      height={540 * scale}
      viewBox="0 0 340 540"
      style={style}
    >
      {/* Ground shadow */}
      <ellipse cx="170" cy="518" rx="76" ry="13" fill="rgba(16, 40, 30, 0.14)" />

      <g transform={`translate(0, ${bob})`}>
        {/* Messenger bag behind left hip */}
        <rect
          x="74"
          y="256"
          width="66"
          height="84"
          rx="14"
          fill={bagBody}
          stroke={bagStrap}
          strokeWidth="4"
        />
        <path
          d="M 74 282 L 140 282"
          stroke={desaturated ? "#9CA3AF" : TRUETYM_COLORS.lime}
          strokeWidth="4"
        />

        {/* Back leg */}
        <g transform={`rotate(${-legSwing}, 155, 345)`}>
          <rect x="136" y="340" width="32" height="148" rx="14" fill={pants} />
          <ellipse cx="156" cy="492" rx="22" ry="11" fill={shoe} />
        </g>

        {/* Front leg */}
        <g transform={`rotate(${legSwing}, 186, 345)`}>
          <rect x="172" y="340" width="32" height="148" rx="14" fill={pants} />
          <ellipse cx="192" cy="492" rx="22" ry="11" fill={shoe} />
        </g>

        {/* Torso / Smart-casual overshirt */}
        <path
          d="M 116 210 C 116 184, 224 184, 224 210 L 218 352 L 122 352 Z"
          fill={shirt}
        />
        {/* Shirt collar */}
        <path
          d="M 150 190 L 170 218 L 190 190 Z"
          fill={desaturated ? "#E5E7EB" : "#CCFBF1"}
        />
        {/* Diagonal shoulder strap for bag */}
        <path
          d="M 188 188 L 120 332 L 134 340 L 204 194 Z"
          fill={bagStrap}
        />

        {/* Back arm */}
        <path
          d="M 122 208 C 102 246, 98 282, 108 310"
          fill="none"
          stroke={shirt}
          strokeWidth="26"
          strokeLinecap="round"
        />
        <circle cx="110" cy="316" r="13" fill={skin} />

        {/* Neck */}
        <rect x="155" y="156" width="30" height="36" rx="12" fill={skin} />

        {/* Ears */}
        <circle cx="127" cy="118" r="10" fill={skin} />
        <circle cx="213" cy="118" r="10" fill={skin} />

        {/* Hair back */}
        <path
          d="M 122 114 C 122 58, 218 58, 218 114 Z"
          fill={hair}
        />

        {/* Head */}
        <ellipse cx="170" cy="116" rx="43" ry="48" fill={skin} />

        {/* Textured wavy hair top */}
        <path
          d="M 124 106 C 126 62, 184 54, 214 78 C 220 88, 218 104, 213 108 C 194 84, 158 84, 134 100 Z"
          fill={hair}
        />

        {/* Eyebrows */}
        <line
          x1="143"
          y1={mood === "confused" ? 100 : 103}
          x2="159"
          y2={mood === "confused" ? 104 : 103}
          stroke={hair}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <line
          x1="181"
          y1={mood === "confused" ? 99 : 103}
          x2="197"
          y2={mood === "confused" ? 97 : 103}
          stroke={hair}
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Eyes */}
        <circle cx="151" cy="115" r="4.5" fill="#10281E" />
        <circle cx="189" cy="115" r="4.5" fill="#10281E" />

        {/* Mouth */}
        {(mood === "happy" || mood === "ready") && (
          <path
            d="M 155 137 Q 170 150 185 137"
            fill="none"
            stroke="#10281E"
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}
        {mood === "waiting" && (
          <line
            x1="158"
            y1="140"
            x2="182"
            y2="140"
            stroke="#10281E"
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}
        {mood === "confused" && (
          <path
            d="M 156 142 Q 170 133 184 142"
            fill="none"
            stroke="#10281E"
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}

        {/* Front arm + Held Prop */}
        {propType === "none" && (
          <g>
            <path
              d="M 218 208 C 236 248, 240 286, 232 316"
              fill="none"
              stroke={shirt}
              strokeWidth="26"
              strokeLinecap="round"
            />
            <circle cx="231" cy="322" r="13" fill={skin} />
          </g>
        )}

        {propType === "clipboard" && (
          <g>
            <path
              d="M 218 208 C 234 244, 244 268, 260 274"
              fill="none"
              stroke={shirt}
              strokeWidth="26"
              strokeLinecap="round"
            />
            <circle cx="264" cy="274" r="13" fill={skin} />
            {/* Heavy Clipboard */}
            <g transform="translate(244, 210) rotate(8)">
              <rect
                x="0"
                y="0"
                width="74"
                height="96"
                rx="10"
                fill="#9CA3AF"
                stroke="#4B5563"
                strokeWidth="4"
              />
              <rect x="22" y="-6" width="30" height="14" rx="4" fill="#374151" />
              <rect x="8" y="14" width="58" height="72" rx="4" fill="#FFFFFF" />
              <line x1="16" y1="28" x2="58" y2="28" stroke="#D1D5DB" strokeWidth="4" />
              <line x1="16" y1="42" x2="52" y2="42" stroke="#D1D5DB" strokeWidth="4" />
              <line x1="16" y1="56" x2="56" y2="56" stroke="#D1D5DB" strokeWidth="4" />
              <line x1="16" y1="70" x2="44" y2="70" stroke="#EF4444" strokeWidth="4" />
            </g>
          </g>
        )}

        {propType === "phone" && (
          <g>
            <path
              d="M 218 208 C 234 244, 246 266, 264 268"
              fill="none"
              stroke={shirt}
              strokeWidth="26"
              strokeLinecap="round"
            />
            <circle cx="268" cy="268" r="13" fill={skin} />
            {/* Sleek TrueTym Phone */}
            <g transform="translate(256, 218) rotate(6)">
              <rect
                x="0"
                y="0"
                width="44"
                height="74"
                rx="10"
                fill={TRUETYM_COLORS.forest}
                stroke={TRUETYM_COLORS.lime}
                strokeWidth="3.5"
              />
              <rect x="5" y="7" width="34" height="60" rx="6" fill="#FFFFFF" />
              <circle cx="22" cy="36" r="11" fill={TRUETYM_COLORS.emerald} />
            </g>
          </g>
        )}
      </g>
    </svg>
  );
};
