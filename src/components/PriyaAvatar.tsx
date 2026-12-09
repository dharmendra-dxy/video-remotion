import React from "react";
import { TRUETYM_COLORS } from "../theme";

type PriyaMood = "focused" | "tired" | "stressed" | "relieved" | "happy";

type PriyaCharacterProps = {
  readonly act: 1 | 2;
  readonly mood?: PriyaMood;
  readonly scale?: number;
  readonly style?: React.CSSProperties;
};

/**
 * Consistent HR Manager character "Priya" (they/them) across both acts.
 * Act 1 uses desaturated charcoal-grey tones; Act 2 uses TrueTym brand greens.
 */
export const PriyaCharacter: React.FC<PriyaCharacterProps> = ({
  act,
  mood = act === 1 ? "tired" : "happy",
  scale = 1,
  style,
}) => {
  const blazerColor = act === 1 ? "#4B5563" : TRUETYM_COLORS.emerald;
  const chairColor = act === 1 ? "#374151" : TRUETYM_COLORS.forest;
  const hairColor = act === 1 ? "#1F2937" : "#143829";
  const skinColor = act === 1 ? "#D1A98E" : "#E6B28D";
  const eyeBagsOpacity = mood === "tired" || mood === "stressed" ? 0.55 : 0;

  return (
    <svg
      width={360 * scale}
      height={380 * scale}
      viewBox="0 0 360 380"
      style={style}
    >
      {/* Chair back */}
      <rect x="96" y="102" width="168" height="205" rx="32" fill={chairColor} />
      {/* Hair bun behind head */}
      <circle cx="180" cy="48" r="28" fill={hairColor} />
      {/* Torso / Blazer */}
      <path
        d="M 86 330 C 86 226, 274 226, 274 330 L 282 376 L 78 376 Z"
        fill={blazerColor}
      />
      {/* Crisp Collar / Lapel */}
      <path d="M 150 238 L 180 282 L 210 238 Z" fill="#FFFFFF" />
      {/* Neck */}
      <rect x="163" y="190" width="34" height="54" rx="14" fill={skinColor} />
      {/* Ears */}
      <circle cx="122" cy="136" r="12" fill={skinColor} />
      <circle cx="238" cy="136" r="12" fill={skinColor} />
      {/* Head */}
      <ellipse cx="180" cy="134" rx="56" ry="62" fill={skinColor} />
      {/* Hair Top */}
      <path
        d="M 122 122 C 122 68, 238 68, 238 122 C 216 96, 166 94, 122 122 Z"
        fill={hairColor}
      />
      {/* Eyebrows */}
      <line
        x1="146"
        y1={mood === "stressed" ? 113 : 116}
        x2="167"
        y2={mood === "stressed" ? 119 : 116}
        stroke={hairColor}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <line
        x1="193"
        y1={mood === "stressed" ? 119 : 116}
        x2="214"
        y2={mood === "stressed" ? 113 : 116}
        stroke={hairColor}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Eyes */}
      <circle cx="157" cy="132" r="5" fill="#111827" />
      <circle cx="203" cy="132" r="5" fill="#111827" />
      {/* Tired under-eye lines in Act 1 */}
      {eyeBagsOpacity > 0 && (
        <g stroke="#6B7280" strokeWidth="2.4" fill="none" opacity={eyeBagsOpacity}>
          <path d="M 149 141 Q 157 145 165 141" />
          <path d="M 195 141 Q 203 145 211 141" />
        </g>
      )}
      {/* Mouth */}
      {mood === "happy" && (
        <path
          d="M 163 160 Q 180 175 197 160"
          fill="none"
          stroke="#111827"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      )}
      {mood === "relieved" && (
        <path
          d="M 165 162 Q 180 171 195 162"
          fill="none"
          stroke="#111827"
          strokeWidth="4"
          strokeLinecap="round"
        />
      )}
      {(mood === "focused" || mood === "tired") && (
        <line
          x1="166"
          y1="164"
          x2="194"
          y2="164"
          stroke="#111827"
          strokeWidth="4"
          strokeLinecap="round"
        />
      )}
      {mood === "stressed" && (
        <path
          d="M 164 168 Q 180 157 196 168"
          fill="none"
          stroke="#111827"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};
