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
 * Scene 3 — Invite & Info (0:20 - 0:32 = 360 frames)
 * RIGHT: HR (Priya) clicks Invite.
 * Envelope flies across to LEFT: Arjun's phone at home.
 * Typing happens on Arjun's phone, filling Basic Info, Employment Info, and Gov IDs
 * on the center Profile Card (0% -> 45%).
 */
const OB03InviteInfoInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // HR panel slides in on RIGHT (0..22f)
  const hrEnter = spring({ frame, fps, config: { damping: 16, stiffness: 135 } });
  const inviteBtnScale = interpolate(frame, [20, 25, 31], [1, 0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const inviteSent = frame >= 26;

  // Envelope flies from RIGHT HR dashboard -> LEFT Arjun's Phone (28..82f)
  const envProg = interpolate(frame, [28, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Arjun's Phone enters on LEFT (16..46f)
  const phoneEnter = spring({
    frame: frame - 16,
    fps,
    config: { damping: 16, stiffness: 135 },
  });
  const phoneTapped = frame >= 86;

  // Typing progress on Arjun's phone across 3 sections
  const basicDone = frame >= 150;
  const employmentDone = frame >= 220;
  const govIdsDone = frame >= 290;

  // Smooth ring interpolation 0% -> 45% (15% per section)
  const ringProgress =
    interpolate(frame, [130, 154], [0, 15], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    interpolate(frame, [200, 224], [0, 15], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) +
    interpolate(frame, [270, 294], [0, 15], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  const activePhoneStep = !phoneTapped
    ? 0
    : frame < 150
      ? 1
      : frame < 220
        ? 2
        : frame < 290
          ? 3
          : 4;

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
        5 DAYS BEFORE JOINING · SELF-ONBOARDING
      </div>

      {/* LEFT SIDE (Employee): Arjun's Phone at Home */}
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
          transform: `translateX(${interpolate(phoneEnter, [0, 1], [-120, 0])}px)`,
          opacity: interpolate(phoneEnter, [0, 0.3], [0, 1], {
            extrapolateRight: "clamp",
          }),
          zIndex: 14,
        }}
      >
        {/* Top Phone Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <ArjunAvatar size={56} status={phoneTapped ? "green" : "neutral"} badge={govIdsDone ? "check" : "none"} />
            <div>
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 21, color: TRUETYM_COLORS.forest }}>
                Arjun&apos;s Phone
              </div>
              <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: TRUETYM_COLORS.emerald }}>
                At Home · Pre-Joining
              </div>
            </div>
          </div>
          <span
            style={{
              backgroundColor: TRUETYM_COLORS.mintSurface,
              color: TRUETYM_COLORS.forest,
              padding: "5px 12px",
              borderRadius: 9999,
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 13,
            }}
          >
            Employee App
          </span>
        </div>

        {/* Invite Notification / Live Self-Entry Fields */}
        {!phoneTapped ? (
          <div
            style={{
              borderRadius: 24,
              backgroundColor: TRUETYM_COLORS.mintBg,
              border: `3px solid ${frame >= 80 ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder}`,
              padding: "28px 22px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 23, color: TRUETYM_COLORS.forest }}>
              {frame >= 80 ? "Invite Received!" : "Waiting for HR invite..."}
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 16, color: TRUETYM_COLORS.mutedInk }}>
              Complete your profile in 2 minutes before Day 1.
            </div>
            <div
              style={{
                backgroundColor: TRUETYM_COLORS.emerald,
                color: "#FFFFFF",
                padding: "14px 20px",
                borderRadius: 16,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 18,
              }}
            >
              Tap to Start Onboarding
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 15,
                color: TRUETYM_COLORS.emerald,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>ARJUN TYPING DETAILS...</span>
              <span>{activePhoneStep <= 3 ? `Step ${activePhoneStep}/3` : "Saved ✓"}</span>
            </div>

            {[
              {
                step: 1,
                label: "Personal / Basic Info",
                typed: "Arjun Mehta · arjun@mail.com",
                start: 92,
                done: basicDone,
              },
              {
                step: 2,
                label: "Employment Info",
                typed: "Product Ops · Join Oct 15",
                start: 162,
                done: employmentDone,
              },
              {
                step: 3,
                label: "Government IDs",
                typed: "PAN · Aadhaar · UAN",
                start: 232,
                done: govIdsDone,
              },
            ].map((field) => {
              const charCount = Math.floor(
                interpolate(frame, [field.start, field.start + 52], [0, field.typed.length], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              );
              const isTyping = frame >= field.start && !field.done;
              return (
                <div
                  key={field.label}
                  style={{
                    borderRadius: 18,
                    padding: "14px 16px",
                    backgroundColor: field.done ? "#ECFDF5" : TRUETYM_COLORS.mintBg,
                    border: `2.5px solid ${
                      isTyping
                        ? TRUETYM_COLORS.lime
                        : field.done
                          ? TRUETYM_COLORS.emerald
                          : TRUETYM_COLORS.mintBorder
                    }`,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 15, color: TRUETYM_COLORS.mutedInk }}>
                      {field.label}
                    </span>
                    {field.done && (
                      <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 15, color: TRUETYM_COLORS.emerald }}>
                        ✓
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: 10,
                      padding: "10px 12px",
                      fontFamily: "Manrope",
                      fontWeight: 700,
                      fontSize: 16,
                      color: TRUETYM_COLORS.forest,
                      minHeight: 42,
                    }}
                  >
                    {field.typed.slice(0, charCount)}
                    {isTyping && frame % 12 < 6 ? "|" : ""}
                  </div>
                </div>
              );
            })}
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
          {govIdsDone ? "All 3 sections synced ✓" : "Zero HR retyping required"}
        </div>
      </div>

      {/* CENTER: Persistent Employee Profile Card (locked at left: 690, top: 105!) */}
      <div style={{ position: "absolute", left: 690, top: 105, zIndex: 12 }}>
        <EmployeeProfileCard
          progress={ringProgress}
          basicDone={basicDone}
          employmentDone={employmentDone}
          govIdsDone={govIdsDone}
        />
      </div>

      {/* RIGHT SIDE (HR): Priya clicks Invite — NO typing on HR side! */}
      <div
        style={{
          position: "absolute",
          right: 88,
          top: 150,
          width: 470,
          backgroundColor: "#FFFFFF",
          borderRadius: 34,
          border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
          boxShadow: "0 24px 64px rgba(28, 78, 57, 0.14)",
          padding: "28px 28px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          transform: `translateX(${interpolate(hrEnter, [0, 1], [120, 0])}px)`,
          opacity: interpolate(hrEnter, [0, 0.3], [0, 1], {
            extrapolateRight: "clamp",
          }),
          zIndex: 14,
        }}
      >
        <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.forest }}>
            HR Dashboard · Priya
          </span>
          <span
            style={{
              backgroundColor: TRUETYM_COLORS.mintSurface,
              color: TRUETYM_COLORS.emerald,
              padding: "5px 12px",
              borderRadius: 9999,
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 13,
            }}
          >
            Admin View
          </span>
        </div>

        <PriyaCharacter act={2} mood="happy" scale={0.58} />

        <div
          style={{
            width: "100%",
            backgroundColor: TRUETYM_COLORS.mintBg,
            borderRadius: 20,
            border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
            padding: "16px 20px",
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 18, color: TRUETYM_COLORS.forest }}>
            Arjun Mehta · Joining Oct 15
          </div>
          <div style={{ fontFamily: "Manrope", fontWeight: 600, fontSize: 15, color: TRUETYM_COLORS.mutedInk, marginTop: 4 }}>
            {inviteSent ? "Invite link sent to Arjun ✓" : "Ready to invite"}
          </div>
        </div>

        <div
          style={{
            width: "100%",
            backgroundColor: inviteSent ? TRUETYM_COLORS.forest : TRUETYM_COLORS.emerald,
            color: inviteSent ? TRUETYM_COLORS.lime : "#FFFFFF",
            border: `3px solid ${inviteSent ? TRUETYM_COLORS.lime : TRUETYM_COLORS.emerald}`,
            borderRadius: 9999,
            padding: "16px 28px",
            textAlign: "center",
            fontFamily: "Manrope",
            fontWeight: 800,
            fontSize: 22,
            transform: `scale(${inviteBtnScale})`,
            boxShadow: "0 14px 32px rgba(25, 161, 111, 0.25)",
          }}
        >
          {inviteSent ? "Invite Sent ✓" : "Send Invite →"}
        </div>

        <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 15, color: TRUETYM_COLORS.mutedInk, textAlign: "center" }}>
          {govIdsDone ? "Auto-populated from Arjun's phone ✓" : "No forms for HR to retype"}
        </div>
      </div>

      {/* Flying Invite Envelope from HR (RIGHT) to Arjun's Phone (LEFT) */}
      {frame >= 28 && frame < 90 && (
        <div
          style={{
            position: "absolute",
            left: interpolate(envProg, [0, 1], [1500, 290]),
            top: interpolate(envProg, [0, 0.5, 1], [540, 220, 420]),
            width: 108,
            height: 76,
            borderRadius: 18,
            backgroundColor: TRUETYM_COLORS.forest,
            border: `4px solid ${TRUETYM_COLORS.lime}`,
            boxShadow: "0 18px 38px rgba(28, 78, 57, 0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 30,
            opacity: interpolate(frame, [76, 90], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <svg width="54" height="38" viewBox="0 0 48 36">
            <rect x="2" y="2" width="44" height="32" rx="6" fill="none" stroke={TRUETYM_COLORS.lime} strokeWidth="3" />
            <path d="M 4 6 L 24 21 L 44 6" fill="none" stroke={TRUETYM_COLORS.lime} strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
      )}

      <SceneCaptionPill name="OB Scene 3 caption">
        One invite · They fill it in, not you
      </SceneCaptionPill>
    </div>
  );
};

export const OB03InviteInfo = Interactive.create({
  Component: OB03InviteInfoInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
