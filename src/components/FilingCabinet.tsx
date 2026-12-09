import React from "react";

type FilingCabinetProps = {
  readonly drawerOpenProgress?: number; // 0 = closed, 1 = overflowing open
  readonly scale?: number;
  readonly style?: React.CSSProperties;
};

/**
 * Reusable grey overflowing filing cabinet asset (Act 1 & Scene 7 dissolve).
 */
export const FilingCabinet: React.FC<FilingCabinetProps> = ({
  drawerOpenProgress = 0.7,
  scale = 1,
  style,
}) => {
  const drawerOffset = drawerOpenProgress * 26;

  return (
    <svg
      width={250 * scale}
      height={340 * scale}
      viewBox="0 0 250 340"
      style={style}
    >
      {/* Cabinet body */}
      <rect
        x="24"
        y="34"
        width="202"
        height="292"
        rx="14"
        fill="#6B7280"
        stroke="#374151"
        strokeWidth="5"
      />
      {/* Bottom 2 closed drawers */}
      {[140, 232].map((y, idx) => (
        <g key={idx}>
          <rect
            x="38"
            y={y}
            width="174"
            height="78"
            rx="8"
            fill="#9CA3AF"
            stroke="#4B5563"
            strokeWidth="3.5"
          />
          <rect x="98" y={y + 16} width="54" height="16" rx="4" fill="#F3F4F6" />
          <rect x="106" y={y + 44} width="38" height="10" rx="5" fill="#374151" />
        </g>
      ))}

      {/* Overflowing folders peeking from top drawer cavity */}
      {drawerOpenProgress > 0.1 && (
        <g>
          <rect x="48" y="22" width="38" height="44" rx="4" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" transform="rotate(-7 67 44)" />
          <rect x="86" y="16" width="42" height="50" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" transform="rotate(4 107 41)" />
          <rect x="128" y="20" width="44" height="46" rx="4" fill="#FDE68A" stroke="#D97706" strokeWidth="2.5" transform="rotate(-3 150 43)" />
          <rect x="164" y="24" width="38" height="42" rx="4" fill="#FCA5A5" stroke="#DC2626" strokeWidth="2.5" transform="rotate(8 183 45)" />
        </g>
      )}

      {/* Top drawer sliding */}
      <g transform={`translate(${-drawerOffset * 0.35}, ${drawerOffset * 0.45})`}>
        <rect
          x="38"
          y="48"
          width="174"
          height="78"
          rx="8"
          fill="#D1D5DB"
          stroke="#374151"
          strokeWidth="3.5"
        />
        <rect x="98" y="64" width="54" height="16" rx="4" fill="#FFFFFF" />
        <rect x="106" y="92" width="38" height="10" rx="5" fill="#374151" />
      </g>
    </svg>
  );
};
