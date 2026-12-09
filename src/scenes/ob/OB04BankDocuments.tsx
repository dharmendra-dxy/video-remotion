import React from "react";
import {
  Easing,
  Interactive,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../../font";
import { ArjunAvatar } from "../../components/ArjunAvatar";
import { DocTileStatus, EmployeeProfileCard } from "../../components/EmployeeProfileCard";
import { PriyaCharacter } from "../../components/PriyaAvatar";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../../theme";

/**
 * Scene 4 — Bank & Documents (0:32 - 0:50 = 540 frames)
 * Beat 4A (0..170f): Bank A/C & IFSC entered on phone -> animates thin line to Payroll icon that lights up.
 * Beat 4B (170..540f): Phone camera uploads 3 docs -> HR Priya swipes right (Approve) & swipes left (Send back + note bubble on Arjun's phone).
 * Ring: 45% -> 70%.
 */
const OB04BankDocumentsInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isDocBeat = frame >= 170;

  // Beat 4A: Bank A/C & IFSC -> Payroll line (0..170f)
  const bankDone = frame >= 56;
  const lineProg = interpolate(frame, [66, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const payrollLit = frame >= 116;
  const payrollPop = spring({
    frame: frame - 116,
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  // Beat 4B: Camera captures 3 docs -> Pending badges (170..260f)
  const offerStatus: DocTileStatus =
    frame < 210 ? "hidden" : frame < 306 ? "pending" : "approved";
  const confirmStatus: DocTileStatus =
    frame < 228 ? "hidden" : frame < 368 ? "pending" : "approved";
  const idStatus: DocTileStatus =
    frame < 246 ? "hidden" : frame < 442 ? "pending" : "rejected";

  // Swipe animations on HR Review View (RIGHT side)
  // Card 1 (Offer Letter): swipe right 282..312
  const swipe1 = interpolate(frame, [282, 312], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  // Card 2 (Job Confirmation): swipe right 344..374
  const swipe2 = interpolate(frame, [344, 374], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  // Card 3 (ID Proof): swipe LEFT (reject!) 416..452
  const swipe3 = interpolate(frame, [416, 452], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  // Note bubble pops onto Arjun's phone when ID Proof is sent back (452f)
  const rejectNotePop = spring({
    frame: frame - 452,
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  // Ring progress: 45% -> 55% (bank) -> 62% (offer) -> 70% (confirmation)
  const ringProgress =
    45 +
    interpolate(frame, [52, 72], [0, 10], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    interpolate(frame, [300, 318], [0, 7], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    interpolate(frame, [362, 380], [0, 8], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  // Camera flash pulse on phone
  const flashAlpha =
    (frame >= 200 && frame <= 207) ||
    (frame >= 218 && frame <= 225) ||
    (frame >= 236 && frame <= 243)
      ? 0.75
      : 0;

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

      {/* Top Pre-joining Label */}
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
        {isDocBeat
          ? "UPLOAD & APPROVAL · APPROVE OR SEND BACK"
          : "BANK DETAILS → PAYROLL SYNC"}
      </div>

      {/* LEFT SIDE (Employee): Arjun's Phone */}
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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <ArjunAvatar
              size={56}
              status={frame >= 452 ? "amber" : "green"}
              badge={frame >= 452 ? "warn" : "check"}
            />
            <div>
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 21, color: TRUETYM_COLORS.forest }}>
                Arjun&apos;s Phone
              </div>
              <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: TRUETYM_COLORS.emerald }}>
                {isDocBeat ? "Document Upload" : "Bank & IFSC Entry"}
              </div>
            </div>
          </div>
        </div>

        {!isDocBeat ? (
          /* Beat 4A Phone UI: Bank Account & IFSC */
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { label: "Account Holder", val: "Arjun Mehta", done: frame >= 24 },
              { label: "Account Number", val: "4829 1029 4829", done: frame >= 38 },
              { label: "IFSC Code", val: "HDFC0001402 ✓", done: frame >= 52 },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  borderRadius: 18,
                  padding: "14px 16px",
                  backgroundColor: item.done ? "#ECFDF5" : TRUETYM_COLORS.mintBg,
                  border: `2.5px solid ${item.done ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder}`,
                }}
              >
                <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: TRUETYM_COLORS.mutedInk }}>
                  {item.label}
                </div>
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 20, color: TRUETYM_COLORS.forest, marginTop: 4 }}>
                  {item.done ? item.val : "Typing..."}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Beat 4B Phone UI: Camera Capture + HR Note Bubble on Reject */
          <div style={{ display: "flex", flexDirection: "column", gap: 16, position: "relative" }}>
            <div
              style={{
                position: "relative",
                height: 270,
                borderRadius: 24,
                backgroundColor: "#123526",
                border: `3px solid ${TRUETYM_COLORS.emerald}`,
                padding: 18,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                overflow: "hidden",
              }}
            >
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 15, color: TRUETYM_COLORS.lime }}>
                CAMERA SCAN · AUTO-CROP
              </div>
              <div
                style={{
                  width: 240,
                  height: 150,
                  borderRadius: 14,
                  backgroundColor: "#FFFFFF",
                  border: `3px dashed ${TRUETYM_COLORS.lime}`,
                  padding: 14,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 16, color: TRUETYM_COLORS.forest }}>
                  {frame < 218 ? "Offer Letter.pdf" : frame < 236 ? "Job Confirmation.pdf" : "PAN_Card_Scan.jpg"}
                </div>
                <div style={{ height: 10, backgroundColor: TRUETYM_COLORS.mintSurface, borderRadius: 4 }} />
                <div style={{ height: 10, backgroundColor: TRUETYM_COLORS.mintSurface, borderRadius: 4, width: "75%" }} />
              </div>
              <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: "rgba(255,255,255,0.85)" }}>
                {frame >= 246 ? "3 Documents Uploaded ✓" : "Capturing & Uploading..."}
              </div>
              {flashAlpha > 0 && (
                <div style={{ position: "absolute", inset: 0, backgroundColor: "#FFFFFF", opacity: flashAlpha }} />
              )}
            </div>

            {/* Reject Path Note Bubble on Arjun's phone */}
            {frame >= 452 && (
              <div
                style={{
                  borderRadius: 22,
                  backgroundColor: TRUETYM_COLORS.amberBg,
                  border: `3px solid ${TRUETYM_COLORS.amberWarn}`,
                  padding: "16px 18px",
                  boxShadow: "0 14px 32px rgba(245, 158, 11, 0.25)",
                  transform: `scale(${rejectNotePop})`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                  <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 15, color: "#B45309" }}>
                    ↩ SENT BACK BY HR
                  </span>
                  <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 13, color: "#B45309" }}>
                    ID Proof
                  </span>
                </div>
                <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 16, color: "#78350F" }}>
                  &ldquo;Please upload a clearer photo of your PAN card.&rdquo;
                </div>
              </div>
            )}
          </div>
        )}

        <div
          style={{
            backgroundColor: TRUETYM_COLORS.forest,
            color: TRUETYM_COLORS.lime,
            padding: "12px 18px",
            borderRadius: 16,
            textAlign: "center",
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 16,
          }}
        >
          {isDocBeat ? "Instant status & feedback" : "Entered once, used downstream"}
        </div>
      </div>

      {/* CENTER: Persistent Employee Profile Card (locked at left: 690, top: 105!) */}
      <div style={{ position: "absolute", left: 690, top: 105, zIndex: 12 }}>
        <EmployeeProfileCard
          progress={ringProgress}
          basicDone
          employmentDone
          govIdsDone
          bankDone={bankDone}
          documents={[
            { label: "Offer Letter", status: offerStatus },
            { label: "Job Confirmation Letter", status: confirmStatus },
            { label: "ID Proof (PAN)", status: idStatus },
          ]}
        />
      </div>

      {/* BEAT 4A: Animated Thin Line from Bank A/C Details -> Payroll Icon on RIGHT */}
      {!isDocBeat && (
        <>
          <svg
            width="240"
            height="140"
            viewBox="0 0 240 140"
            style={{
              position: "absolute",
              left: 1226,
              top: 405,
              zIndex: 18,
              pointerEvents: "none",
            }}
          >
            <path
              d="M 0 70 C 80 70, 120 70, 210 70"
              fill="none"
              stroke={TRUETYM_COLORS.emerald}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="220"
              strokeDashoffset={220 * (1 - lineProg)}
            />
            {lineProg > 0.85 && (
              <polygon points="204,58 226,70 204,82" fill={TRUETYM_COLORS.emerald} />
            )}
          </svg>

          {/* Small Payroll Icon Card that lights up on RIGHT */}
          <div
            style={{
              position: "absolute",
              right: 92,
              top: 345,
              width: 390,
              borderRadius: 32,
              backgroundColor: payrollLit ? TRUETYM_COLORS.forest : "#FFFFFF",
              border: `4px solid ${payrollLit ? TRUETYM_COLORS.lime : TRUETYM_COLORS.mintBorder}`,
              boxShadow: payrollLit
                ? "0 26px 68px rgba(28, 78, 57, 0.3)"
                : "0 18px 46px rgba(28, 78, 57, 0.1)",
              padding: "32px 28px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              transform: `scale(${payrollLit ? interpolate(payrollPop, [0, 0.5, 1], [1.08, 0.98, 1]) : 1})`,
              zIndex: 14,
            }}
          >
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: 24,
                backgroundColor: payrollLit ? TRUETYM_COLORS.lime : TRUETYM_COLORS.mintSurface,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 40,
                color: TRUETYM_COLORS.forestDeep,
              }}
            >
              ₹
            </div>
            <div
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 28,
                color: payrollLit ? "#FFFFFF" : TRUETYM_COLORS.forest,
              }}
            >
              TrueTym Payroll
            </div>
            <div
              style={{
                backgroundColor: payrollLit ? "rgba(141, 227, 43, 0.2)" : TRUETYM_COLORS.mintBg,
                color: payrollLit ? TRUETYM_COLORS.lime : TRUETYM_COLORS.mutedInk,
                padding: "8px 18px",
                borderRadius: 9999,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 16,
              }}
            >
              {payrollLit ? "Bank & IFSC Linked ✓" : "Waiting for Bank A/C..."}
            </div>
          </div>
        </>
      )}

      {/* BEAT 4B: RIGHT SIDE (HR): Priya's Document Review Swipe View */}
      {isDocBeat && (
        <div
          style={{
            position: "absolute",
            right: 88,
            top: 135,
            width: 470,
            height: 675,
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
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.forest }}>
                HR Review · Priya
              </div>
              <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: TRUETYM_COLORS.mutedInk }}>
                Swipe right to approve · left to send back
              </div>
            </div>
            <PriyaCharacter act={2} mood="focused" scale={0.26} />
          </div>

          {/* Swipe Deck */}
          <div
            style={{
              position: "relative",
              height: 360,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Card 3: ID Proof (PAN) — Swipes LEFT in Amber */}
            {frame >= 246 && (
              <div
                style={{
                  position: "absolute",
                  width: 370,
                  height: 295,
                  borderRadius: 26,
                  backgroundColor: swipe3 > 0.1 ? TRUETYM_COLORS.amberBg : "#FFFFFF",
                  border: `4px solid ${swipe3 > 0.1 ? TRUETYM_COLORS.amberWarn : TRUETYM_COLORS.mintBorder}`,
                  boxShadow: "0 18px 40px rgba(28, 78, 57, 0.14)",
                  padding: 24,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transform: `translateX(${interpolate(swipe3, [0, 1], [0, -78])}px) rotate(${interpolate(swipe3, [0, 1], [0, -9])}deg)`,
                  opacity: interpolate(swipe3, [0.7, 1], [1, 0.92], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                  zIndex: 11,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 21, color: TRUETYM_COLORS.forest }}>
                    ID Proof (PAN)
                  </span>
                  <span
                    style={{
                      backgroundColor: swipe3 > 0.25 ? TRUETYM_COLORS.amberWarn : "#F1F5F9",
                      color: swipe3 > 0.25 ? "#FFFFFF" : "#475569",
                      padding: "5px 14px",
                      borderRadius: 9999,
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 14,
                    }}
                  >
                    {swipe3 > 0.25 ? "← Sent back" : "Pending"}
                  </span>
                </div>
                <div style={{ height: 110, borderRadius: 14, backgroundColor: "#F8FAFC", border: "2px dashed #CBD5E1", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Manrope", fontWeight: 700, fontSize: 16, color: "#64748B", filter: "blur(0.8px)" }}>
                  PAN_Card_Scan.jpg (Glare)
                </div>
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 16, color: "#B45309", textAlign: "center" }}>
                  {swipe3 > 0.25 ? "← Swipe Left · Note sent to Arjun" : "Reviewing image clarity..."}
                </div>
              </div>
            )}

            {/* Card 2: Job Confirmation Letter — Swipes RIGHT in Green */}
            {frame >= 228 && swipe2 < 0.98 && (
              <div
                style={{
                  position: "absolute",
                  width: 370,
                  height: 295,
                  borderRadius: 26,
                  backgroundColor: swipe2 > 0.1 ? "#DCFCE7" : "#FFFFFF",
                  border: `4px solid ${swipe2 > 0.1 ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder}`,
                  boxShadow: "0 18px 40px rgba(28, 78, 57, 0.16)",
                  padding: 24,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transform: `translateX(${interpolate(swipe2, [0, 1], [0, 220])}px) rotate(${interpolate(swipe2, [0, 1], [0, 12])}deg)`,
                  opacity: 1 - swipe2,
                  zIndex: 12,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 20, color: TRUETYM_COLORS.forest }}>
                    Job Confirmation
                  </span>
                  <span style={{ backgroundColor: TRUETYM_COLORS.emerald, color: "#FFFFFF", padding: "5px 14px", borderRadius: 9999, fontFamily: "Manrope", fontWeight: 800, fontSize: 14 }}>
                    {swipe2 > 0.1 ? "Approved ✓" : "Pending"}
                  </span>
                </div>
                <div style={{ height: 110, borderRadius: 14, backgroundColor: TRUETYM_COLORS.mintBg, border: `2px solid ${TRUETYM_COLORS.mintBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Manrope", fontWeight: 700, fontSize: 17, color: TRUETYM_COLORS.forest }}>
                  Signed Confirmation PDF
                </div>
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 16, color: TRUETYM_COLORS.emerald, textAlign: "center" }}>
                  Swipe Right → Approve ✓
                </div>
              </div>
            )}

            {/* Card 1: Offer Letter — Swipes RIGHT in Green */}
            {frame >= 210 && swipe1 < 0.98 && (
              <div
                style={{
                  position: "absolute",
                  width: 370,
                  height: 295,
                  borderRadius: 26,
                  backgroundColor: swipe1 > 0.1 ? "#DCFCE7" : "#FFFFFF",
                  border: `4px solid ${swipe1 > 0.1 ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder}`,
                  boxShadow: "0 18px 40px rgba(28, 78, 57, 0.18)",
                  padding: 24,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transform: `translateX(${interpolate(swipe1, [0, 1], [0, 220])}px) rotate(${interpolate(swipe1, [0, 1], [0, 12])}deg)`,
                  opacity: 1 - swipe1,
                  zIndex: 13,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 21, color: TRUETYM_COLORS.forest }}>
                    Offer Letter
                  </span>
                  <span style={{ backgroundColor: TRUETYM_COLORS.emerald, color: "#FFFFFF", padding: "5px 14px", borderRadius: 9999, fontFamily: "Manrope", fontWeight: 800, fontSize: 14 }}>
                    {swipe1 > 0.1 ? "Approved ✓" : "Pending"}
                  </span>
                </div>
                <div style={{ height: 110, borderRadius: 14, backgroundColor: TRUETYM_COLORS.mintBg, border: `2px solid ${TRUETYM_COLORS.mintBorder}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Manrope", fontWeight: 700, fontSize: 17, color: TRUETYM_COLORS.forest }}>
                  Signed Offer Letter.pdf
                </div>
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 16, color: TRUETYM_COLORS.emerald, textAlign: "center" }}>
                  Swipe Right → Approve ✓
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons Indicator */}
          <div style={{ display: "flex", gap: 14 }}>
            <div
              style={{
                flex: 1,
                backgroundColor: swipe3 > 0.1 ? TRUETYM_COLORS.amberWarn : TRUETYM_COLORS.amberBg,
                color: swipe3 > 0.1 ? "#FFFFFF" : "#B45309",
                padding: "13px 16px",
                borderRadius: 16,
                textAlign: "center",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 17,
              }}
            >
              ← Send Back
            </div>
            <div
              style={{
                flex: 1,
                backgroundColor:
                  (swipe1 > 0.05 && swipe1 < 0.95) || (swipe2 > 0.05 && swipe2 < 0.95)
                    ? TRUETYM_COLORS.emerald
                    : "#DCFCE7",
                color:
                  (swipe1 > 0.05 && swipe1 < 0.95) || (swipe2 > 0.05 && swipe2 < 0.95)
                    ? "#FFFFFF"
                    : TRUETYM_COLORS.forest,
                padding: "13px 16px",
                borderRadius: 16,
                textAlign: "center",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 17,
              }}
            >
              Approve ✓ →
            </div>
          </div>
        </div>
      )}

      {/* Split Captions for Scene 4 */}
      <Sequence durationInFrames={170} layout="none">
        <SceneCaptionPill name="OB Scene 4A caption">
          Bank details → payroll, once
        </SceneCaptionPill>
      </Sequence>
      <Sequence from={170} durationInFrames={370} layout="none">
        <SceneCaptionPill name="OB Scene 4B caption">
          Document approval · Approve or send back
        </SceneCaptionPill>
      </Sequence>
    </div>
  );
};

export const OB04BankDocuments = Interactive.create({
  Component: OB04BankDocumentsInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
