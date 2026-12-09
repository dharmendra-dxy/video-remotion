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
import { ArjunAvatar } from "../../components/ArjunAvatar";
import { EmployeeProfileCard } from "../../components/EmployeeProfileCard";
import { PriyaCharacter } from "../../components/PriyaAvatar";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../../theme";

/**
 * Scene 5 — Salary & Structure (0:50 - 1:04 = 432 frames incl. 12f fade overlap)
 * RIGHT: HR (Priya) opens Salary Details -> fluid CTC -> Basic / HRA / Other + PF / ESI -> Net Take-Home cascade.
 * CENTER: Shift: 9:00-18:00 & Leave policy: Standard chips drop onto card -> Ring 70% -> 100% -> Card flips to Ready (1 day before joining!).
 */
const OB05SalaryStructureInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Cascade stages (28..215f)
  const ctcPop = spring({ frame: frame - 26, fps, config: { damping: 14, stiffness: 170 } });
  const branchLinesProg = interpolate(frame, [52, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const earn1 = spring({ frame: frame - 72, fps, config: { damping: 15, stiffness: 165 } });
  const earn2 = spring({ frame: frame - 88, fps, config: { damping: 15, stiffness: 165 } });
  const earn3 = spring({ frame: frame - 104, fps, config: { damping: 15, stiffness: 165 } });

  const ded1 = spring({ frame: frame - 122, fps, config: { damping: 15, stiffness: 165 } });
  const ded2 = spring({ frame: frame - 138, fps, config: { damping: 15, stiffness: 165 } });

  const netLineProg = interpolate(frame, [148, 178], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const netPop = spring({ frame: frame - 174, fps, config: { damping: 12, stiffness: 175 } });

  // Two policy chips drop onto center Profile Card (220..270f)
  const shiftChip = frame >= 222;
  const leaveChip = frame >= 252;

  // Ring 70% -> 100% (265..312f)
  const ringProgress =
    70 +
    interpolate(frame, [262, 312], [0, 30], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });

  // Card flips to READY state (326..372f)
  const flipProgress = interpolate(frame, [326, 372], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: TRUETYM_COLORS.mintBg,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F3FBF7 65%, #E7F7EE 100%)",
        }}
      />

      {/* Top Pre-Joining Stamp */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 42,
          transform: "translateX(-50%)",
          backgroundColor: TRUETYM_COLORS.forest,
          color: TRUETYM_COLORS.lime,
          padding: "8px 24px",
          borderRadius: 9999,
          fontFamily: "Manrope",
          fontWeight: 800,
          fontSize: 18,
          boxShadow: "0 10px 26px rgba(28, 78, 57, 0.18)",
        }}
      >
        {frame >= 350
          ? "OCT 14 · COMPLETE BEFORE DAY ONE ✓"
          : "COMPENSATION · SHIFT · LEAVE POLICY"}
      </div>

      {/* LEFT SIDE (Employee): Arjun's Phone receiving final setup */}
      <div
        style={{
          position: "absolute",
          left: 88,
          top: 120,
          width: 470,
          height: 700,
          borderRadius: 48,
          backgroundColor: "#FFFFFF",
          border: `9px solid ${TRUETYM_COLORS.forest}`,
          boxShadow: "0 26px 70px rgba(28, 78, 57, 0.18)",
          padding: "26px 24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 14,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <ArjunAvatar
            size={56}
            status="green"
            mood="happy"
            badge={frame >= 312 ? "check" : "none"}
          />
          <div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 21, color: TRUETYM_COLORS.forest }}>
              Arjun&apos;s App
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: TRUETYM_COLORS.emerald }}>
              {frame >= 350 ? "Ready for Day 1 ✓" : "Receiving HR Setup..."}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              borderRadius: 20,
              padding: "16px 18px",
              backgroundColor: frame >= 176 ? "#ECFDF5" : TRUETYM_COLORS.mintBg,
              border: `2.5px solid ${frame >= 176 ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder}`,
            }}
          >
            <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: TRUETYM_COLORS.mutedInk }}>
              Monthly Take-Home
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 30, color: TRUETYM_COLORS.forest, marginTop: 4 }}>
              {frame >= 176 ? "₹ 74,600 / mo ✓" : "Configuring..."}
            </div>
          </div>

          <div
            style={{
              borderRadius: 20,
              padding: "16px 18px",
              backgroundColor: shiftChip ? "#ECFDF5" : TRUETYM_COLORS.mintBg,
              border: `2.5px solid ${shiftChip ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder}`,
            }}
          >
            <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: TRUETYM_COLORS.mutedInk }}>
              Assigned Shift
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.forest, marginTop: 4 }}>
              {shiftChip ? "9:00–18:00 · Site A ✓" : "Pending"}
            </div>
          </div>

          <div
            style={{
              borderRadius: 20,
              padding: "16px 18px",
              backgroundColor: leaveChip ? "#ECFDF5" : TRUETYM_COLORS.mintBg,
              border: `2.5px solid ${leaveChip ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder}`,
            }}
          >
            <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: TRUETYM_COLORS.mutedInk }}>
              Leave Policy
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.forest, marginTop: 4 }}>
              {leaveChip ? "Standard Policy ✓" : "Pending"}
            </div>
          </div>
        </div>

        <div
          style={{
            backgroundColor: frame >= 350 ? TRUETYM_COLORS.lime : TRUETYM_COLORS.forest,
            color: frame >= 350 ? TRUETYM_COLORS.forestDeep : TRUETYM_COLORS.lime,
            padding: "14px 18px",
            borderRadius: 16,
            textAlign: "center",
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 18,
          }}
        >
          {frame >= 350 ? "See you tomorrow at 9:00 AM ✓" : "Profile syncing live..."}
        </div>
      </div>

      {/* CENTER: Persistent Employee Profile Card (locked at left: 690, top: 105!) */}
      <div style={{ position: "absolute", left: 690, top: 105, zIndex: 14 }}>
        <EmployeeProfileCard
          progress={ringProgress}
          basicDone
          employmentDone
          govIdsDone
          bankDone
          documents={[
            { label: "Offer Letter", status: "approved" },
            { label: "Job Confirmation Letter", status: "approved" },
            { label: "ID Proof (PAN)", status: "approved" },
          ]}
          shiftChip={shiftChip}
          leaveChip={leaveChip}
          flipProgress={flipProgress}
        />
      </div>

      {/* RIGHT SIDE (HR): Salary Details Panel with Fluid CTC -> Components Cascade */}
      <div
        style={{
          position: "absolute",
          right: 76,
          top: 115,
          width: 500,
          height: 710,
          backgroundColor: "#FFFFFF",
          borderRadius: 34,
          border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
          boxShadow: "0 24px 64px rgba(28, 78, 57, 0.14)",
          padding: "24px 26px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 14,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 23, color: TRUETYM_COLORS.forest }}>
              Salary Details · Priya
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: TRUETYM_COLORS.emerald }}>
              Single CTC → Auto Breakdown
            </div>
          </div>
          <PriyaCharacter act={2} mood="happy" scale={0.25} />
        </div>

        {/* Fluid Cascade Container */}
        <div
          style={{
            position: "relative",
            flex: 1,
            marginTop: 12,
            marginBottom: 12,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* SVG Cascade Connector Lines */}
          <svg
            width="440"
            height="430"
            viewBox="0 0 440 430"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Top stem to Earnings & Deductions */}
            <path
              d="M 220 72 L 220 106 M 220 106 C 125 106, 118 114, 118 136 M 220 106 C 325 106, 338 114, 338 144"
              fill="none"
              stroke={TRUETYM_COLORS.emerald}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="340"
              strokeDashoffset={340 * (1 - branchLinesProg)}
            />
            {/* Bottom convergence to Net Take-Home */}
            <path
              d="M 118 302 C 118 338, 220 338, 220 362 M 338 274 C 338 338, 220 338, 220 362"
              fill="none"
              stroke={TRUETYM_COLORS.forest}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="280"
              strokeDashoffset={280 * (1 - netLineProg)}
            />
          </svg>

          {/* Top Single CTC Input Pill */}
          <div
            style={{
              width: 340,
              borderRadius: 20,
              backgroundColor: TRUETYM_COLORS.forest,
              border: `3px solid ${TRUETYM_COLORS.lime}`,
              padding: "14px 22px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 14px 30px rgba(28, 78, 57, 0.22)",
              transform: `scale(${ctcPop})`,
              zIndex: 4,
            }}
          >
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 18, color: TRUETYM_COLORS.lime }}>
              CTC
            </span>
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 25, color: "#FFFFFF" }}>
              ₹ 80,000 / mo
            </span>
          </div>

          {/* Middle Split: Left = Stacked Earnings | Right = Deductions Branching Off */}
          <div
            style={{
              width: "100%",
              display: "grid",
              gridTemplateColumns: "1.15fr 0.85fr",
              gap: 14,
              alignItems: "center",
              zIndex: 4,
            }}
          >
            {/* Stacked Earnings */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Basic", val: "₹ 40,000", s: earn1 },
                { label: "HRA", val: "₹ 20,000", s: earn2 },
                { label: "Other allow.", val: "₹ 20,000", s: earn3 },
              ].map((row) => (
                <div
                  key={row.label}
                  style={{
                    borderRadius: 14,
                    backgroundColor: TRUETYM_COLORS.mintBg,
                    border: `2px solid ${TRUETYM_COLORS.emerald}`,
                    padding: "10px 14px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    transform: `translateY(${interpolate(row.s, [0, 1], [-24, 0])}px) scale(${interpolate(row.s, [0, 1], [0.88, 1])})`,
                    opacity: interpolate(row.s, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
                  }}
                >
                  <span style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 16, color: TRUETYM_COLORS.forest }}>
                    {row.label}
                  </span>
                  <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 17, color: TRUETYM_COLORS.emerald }}>
                    {row.val}
                  </span>
                </div>
              ))}
            </div>

            {/* Branching Deductions */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { label: "PF", val: "− ₹ 3,600", s: ded1 },
                { label: "ESI", val: "− ₹ 1,800", s: ded2 },
              ].map((ded) => (
                <div
                  key={ded.label}
                  style={{
                    borderRadius: 14,
                    backgroundColor: TRUETYM_COLORS.amberBg,
                    border: `2px solid ${TRUETYM_COLORS.amberWarn}`,
                    padding: "11px 14px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    transform: `translateX(${interpolate(ded.s, [0, 1], [-20, 0])}px) scale(${interpolate(ded.s, [0, 1], [0.88, 1])})`,
                    opacity: interpolate(ded.s, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
                  }}
                >
                  <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 15, color: "#92400E" }}>
                    {ded.label}
                  </span>
                  <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 16, color: "#B45309" }}>
                    {ded.val}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Settled Net Take-Home */}
          <div
            style={{
              width: "100%",
              borderRadius: 20,
              backgroundColor: TRUETYM_COLORS.forest,
              border: `3.5px solid ${TRUETYM_COLORS.lime}`,
              padding: "16px 22px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: "0 16px 36px rgba(28, 78, 57, 0.28)",
              transform: `scale(${interpolate(netPop, [0, 0.6, 1], [0.85, 1.04, 1])})`,
              opacity: interpolate(netPop, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
              zIndex: 4,
            }}
          >
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 19, color: "#FFFFFF" }}>
              Net Take-Home
            </span>
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 27, color: TRUETYM_COLORS.lime }}>
              ₹ 74,600 ✓
            </span>
          </div>
        </div>

        {/* Bottom HR Policy Quick-Assign Status */}
        <div style={{ display: "flex", gap: 10 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: shiftChip ? "#DCFCE7" : TRUETYM_COLORS.mintBg,
              border: `2px solid ${shiftChip ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder}`,
              borderRadius: 14,
              padding: "10px 12px",
              textAlign: "center",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 14,
              color: TRUETYM_COLORS.forest,
            }}
          >
            {shiftChip ? "Shift Assigned ✓" : "Assign Shift..."}
          </div>
          <div
            style={{
              flex: 1,
              backgroundColor: leaveChip ? "#DCFCE7" : TRUETYM_COLORS.mintBg,
              border: `2px solid ${leaveChip ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder}`,
              borderRadius: 14,
              padding: "10px 12px",
              textAlign: "center",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 14,
              color: TRUETYM_COLORS.forest,
            }}
          >
            {leaveChip ? "Leave Assigned ✓" : "Assign Leave..."}
          </div>
        </div>
      </div>

      <SceneCaptionPill name="OB Scene 5 caption">
        Salary structure · Shift &amp; leave policy assigned · Ready — before day one
      </SceneCaptionPill>
    </div>
  );
};

export const OB05SalaryStructure = Interactive.create({
  Component: OB05SalaryStructureInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
