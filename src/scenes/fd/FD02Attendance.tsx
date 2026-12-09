import React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../../font";
import { DayMinuteCounter } from "../../components/DayMinuteCounter";
import { PriyaDeskStage } from "../../components/PriyaDeskStage";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";

const FD02AttendanceInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Long biometric receipt strip unrolling across desk & off-frame
  const receiptUnroll = interpolate(frame, [12, 95], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Sticky note lands: "Site B — no data?"
  const stickyPop = spring({
    frame: frame - 156,
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  const rows = [
    { name: "041 · A. Mehta", bio: "09:04", reg: "09:00", qFrame: 0 },
    { name: "042 · R. Verma", bio: "09:12", reg: "???", qFrame: 102 },
    { name: "043 · S. Iyer", bio: "--:--", reg: "09:05", qFrame: 122 },
    { name: "044 · K. Nair", bio: "08:58", reg: "ABS?", qFrame: 142 },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#E5E7EB",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <DayMinuteCounter mode="day" day={1} />

      <PriyaDeskStage act={1} mood="focused">
        {/* Biometric Device + Long Unrolling Receipt */}
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 230,
            width: 220,
            height: 220,
            borderRadius: 24,
            backgroundColor: "#374151",
            border: "4px solid #1F2937",
            boxShadow: "0 18px 40px rgba(0,0,0,0.18)",
            padding: 20,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 16, color: "#D1D5DB" }}>
            BIOMETRIC CSV
          </div>
          <div style={{ backgroundColor: "#111827", borderRadius: 12, padding: 14, color: "#9CA3AF", fontFamily: "Manrope", fontWeight: 700, fontSize: 15 }}>
            EXPORTING RAW LOGS...
          </div>
          <div style={{ height: 10, borderRadius: 9999, backgroundColor: "#6B7280" }} />
        </div>

        {/* Long Receipt Strip unrolling across desk */}
        <div
          style={{
            position: "absolute",
            left: 280,
            top: 390,
            width: interpolate(receiptUnroll, [0, 1], [60, 1040]),
            height: 68,
            backgroundColor: "#F9FAFB",
            border: "2.5px dashed #9CA3AF",
            borderRadius: 8,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            gap: 28,
            paddingLeft: 18,
            zIndex: 8,
          }}
        >
          {["09:04:12 #041", "09:12:55 #042", "ERR #043", "08:58:02 #044", "10:15:09 #045", "NO_SYNC #046"].map(
            (txt, i) => (
              <span
                key={i}
                style={{
                  fontFamily: "Manrope",
                  fontWeight: 700,
                  fontSize: 16,
                  color: txt.includes("ERR") || txt.includes("NO_SYNC") ? "#DC2626" : "#4B5563",
                  whiteSpace: "nowrap",
                }}
              >
                {txt}
              </span>
            ),
          )}
        </div>

        {/* Paper Register with Question Marks */}
        <div
          style={{
            position: "absolute",
            right: 85,
            top: 125,
            width: 440,
            backgroundColor: "#FFFFFF",
            border: "3px solid #9CA3AF",
            borderRadius: 18,
            boxShadow: "0 20px 50px rgba(0,0,0,0.14)",
            padding: "22px 26px",
            zIndex: 12,
          }}
        >
          <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 20, color: "#374151", marginBottom: 14 }}>
            PAPER REGISTER vs EXPORT
          </div>
          {rows.map((r) => {
            const hasQ = r.qFrame > 0 && frame >= r.qFrame;
            return (
              <div
                key={r.name}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.4fr 0.8fr 0.8fr 0.5fr",
                  alignItems: "center",
                  padding: "12px 10px",
                  borderBottom: "2px solid #E5E7EB",
                  backgroundColor: hasQ ? "#FEF2F2" : "transparent",
                  fontFamily: "Manrope",
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#374151",
                }}
              >
                <span>{r.name}</span>
                <span>{r.bio}</span>
                <span>{r.reg}</span>
                <span style={{ textAlign: "right", color: hasQ ? "#DC2626" : "#4B5563", fontWeight: 800, fontSize: 22 }}>
                  {hasQ ? "?" : "✓"}
                </span>
              </div>
            );
          })}
        </div>

        {/* Sticky Note: "Site B — no data?" */}
        {frame >= 154 && (
          <div
            style={{
              position: "absolute",
              left: 340,
              top: 165,
              width: 240,
              backgroundColor: "#FEF08A",
              border: "3px solid #CA8A04",
              borderRadius: 10,
              padding: "18px 20px",
              boxShadow: "0 16px 34px rgba(0,0,0,0.16)",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 22,
              color: "#713F12",
              zIndex: 20,
              transform: `rotate(-5deg) scale(${stickyPop})`,
            }}
          >
            Site B — no data?
          </div>
        )}
      </PriyaDeskStage>

      <SceneCaptionPill name="FD Scene 2 caption" variant="grey">
        Attendance: 2 sources, 1 mismatch
      </SceneCaptionPill>
    </div>
  );
};

export const FD02Attendance = Interactive.create({
  Component: FD02AttendanceInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
