import React from "react";
import { Img, staticFile } from "remotion";
import { TRUETYM_COLORS } from "../theme";

export type SpineNodeId =
  | "day1"
  | "day2"
  | "shifts"
  | "leave"
  | "timesheet"
  | "payday"
  | "record";

const SPINE_NODES: { id: SpineNodeId; label: string }[] = [
  { id: "day1", label: "Day 1" },
  { id: "day2", label: "Day 2" },
  { id: "shifts", label: "Shifts" },
  { id: "leave", label: "Leave" },
  { id: "timesheet", label: "Timesheet" },
  { id: "payday", label: "Payday" },
  { id: "record", label: "Record" },
];

type TimelineSpineProps = {
  readonly activeNode: SpineNodeId;
  readonly opacity?: number;
  readonly topMarkScale?: number;
};

/**
 * Persistent vertical timeline spine anchored at centre frame from Scene 2
 * through Scene 8.
 */
export const TimelineSpine: React.FC<TimelineSpineProps> = ({
  activeNode,
  opacity = 1,
  topMarkScale = 1,
}) => {
  const activeIdx = SPINE_NODES.findIndex((n) => n.id === activeNode);
  const progressPct = ((activeIdx + 0.5) / SPINE_NODES.length) * 100;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: 38,
        bottom: 136,
        width: 140,
        marginLeft: -70,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
        opacity,
        zIndex: 4,
      }}
    >
      {/* TrueTym Mark crowning the spine */}
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 9999,
          backgroundColor: TRUETYM_COLORS.forest,
          border: `3px solid ${TRUETYM_COLORS.lime}`,
          boxShadow: "0 10px 24px rgba(28, 78, 57, 0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${topMarkScale})`,
          zIndex: 3,
        }}
      >
        <Img
          src={staticFile("truetym-logo-small.png")}
          style={{ width: 38, height: 38, objectFit: "contain" }}
        />
      </div>

      {/* Vertical Spine Line + Nodes */}
      <div
        style={{
          position: "relative",
          flex: 1,
          width: 6,
          backgroundColor: "#DCEEE3",
          borderRadius: 9999,
          marginTop: 8,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "28px 0",
        }}
      >
        {/* Emerald fill up to active node */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: `${progressPct}%`,
            borderRadius: 9999,
            background: `linear-gradient(180deg, ${TRUETYM_COLORS.forest} 0%, ${TRUETYM_COLORS.emerald} 100%)`,
          }}
        />

        {SPINE_NODES.map((node, idx) => {
          const isCompleted = idx < activeIdx;
          const isActive = idx === activeIdx;
          return (
            <div
              key={node.id}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 2,
              }}
            >
              <div
                style={{
                  width: isActive ? 26 : 16,
                  height: isActive ? 26 : 16,
                  borderRadius: 9999,
                  backgroundColor: isActive
                    ? TRUETYM_COLORS.lime
                    : isCompleted
                      ? TRUETYM_COLORS.emerald
                      : "#FFFFFF",
                  border: `3px solid ${
                    isActive || isCompleted
                      ? TRUETYM_COLORS.forest
                      : "#BDDAC9"
                  }`,
                  boxShadow: isActive
                    ? "0 0 0 8px rgba(141, 227, 43, 0.28)"
                    : "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 24,
                  backgroundColor: isActive
                    ? TRUETYM_COLORS.forest
                    : "rgba(255,255,255,0.92)",
                  color: isActive
                    ? TRUETYM_COLORS.lime
                    : isCompleted
                      ? TRUETYM_COLORS.forest
                      : "#7A9989",
                  border: `1.5px solid ${
                    isActive ? TRUETYM_COLORS.lime : "#D5E8DC"
                  }`,
                  padding: isActive ? "4px 12px" : "2px 9px",
                  borderRadius: 9999,
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: isActive ? 14 : 12,
                  whiteSpace: "nowrap",
                  boxShadow: isActive
                    ? "0 6px 14px rgba(28,78,57,0.22)"
                    : "none",
                }}
              >
                {isCompleted ? `${node.label} ✓` : node.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
