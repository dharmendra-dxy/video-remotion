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
import { ArjunWalker } from "../../components/ArjunWalker";
import { FilingCabinet } from "../../components/FilingCabinet";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";

/**
 * Scene 1 — The Problem (0:00 - 0:14 = 420 frames)
 * Arjun walks in ready on Day 1 (exact match-cut framing for Scene 6),
 * gets handed a clipboard, then forms, photocopies, WhatsApp passbook,
 * overflowing cabinet, and Day 1 -> Day 7 waiting beat.
 */
const OB01ProblemInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Walk in 0..55f, then stop at x=250 (identical anchor to Scene 6!)
  const walkProg = interpolate(frame, [0, 56], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const arjunX = interpolate(walkProg, [0, 1], [-220, 250]);
  const stridePhase = frame < 56 ? frame * 0.34 : 0;

  // Clipboard handed at frame 62
  const hasClipboard = frame >= 62;
  const clipboardPop = spring({
    frame: frame - 62,
    fps,
    config: { damping: 14, stiffness: 170 },
  });

  // Beat 1 (115f): Stack of printed forms thuds down
  const formsDrop = spring({
    frame: frame - 115,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  // Beat 2 (155f): Photocopier spits out PAN & Aadhaar copies
  const copierEnter = spring({
    frame: frame - 152,
    fps,
    config: { damping: 15, stiffness: 150 },
  });
  const copyOut1 = spring({
    frame: frame - 170,
    fps,
    config: { damping: 14, stiffness: 165 },
  });
  const copyOut2 = spring({
    frame: frame - 186,
    fps,
    config: { damping: 14, stiffness: 165 },
  });

  // Beat 3 (208f): Phone shows blurry passbook photo in WhatsApp thread
  const phonePop = spring({
    frame: frame - 208,
    fps,
    config: { damping: 14, stiffness: 155 },
  });

  // Beat 4 (265f): Manila folder swells & slides into overflowing cabinet drawer that slams
  const folderSlide = interpolate(frame, [265, 294], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.25, 1),
  });
  const drawerOpen =
    frame < 275
      ? 0.85
      : frame < 296
        ? interpolate(frame, [275, 296], [0.85, 0.2], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 0.25;

  // Final beat (320..420f): Calendar flips Day 1 -> Day 7 while Arjun still waits
  const dayNumber = Math.min(
    7,
    1 +
      Math.floor(
        interpolate(frame, [320, 386], [0, 6.4], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      ),
  );
  const calPop = spring({
    frame: frame - 318,
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#E5E7EB",
        overflow: "hidden",
      }}
    >
      {/* Subtle desaturated office wall + floor band (shared camera framing with Scene 6) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #F1F5F9 0%, #E2E8F0 72%, #CBD5E1 72%, #94A3B8 100%)",
        }}
      />

      {/* Office entrance door frame on left (mirrored in Scene 6) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 140,
          width: 240,
          height: 640,
          borderRadius: "18px 18px 0 0",
          backgroundColor: "#CBD5E1",
          border: "6px solid #94A3B8",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 22,
            top: 300,
            width: 14,
            height: 54,
            borderRadius: 7,
            backgroundColor: "#64748B",
          }}
        />
      </div>

      {/* Top-left Day Status Tag */}
      <div
        style={{
          position: "absolute",
          left: 68,
          top: 52,
          backgroundColor: "#374151",
          color: "#F9FAFB",
          padding: "10px 24px",
          borderRadius: 9999,
          fontFamily: "Manrope",
          fontWeight: 800,
          fontSize: 22,
          letterSpacing: "0.02em",
          boxShadow: "0 10px 24px rgba(0,0,0,0.14)",
        }}
      >
        DAY {dayNumber} · {dayNumber >= 7 ? "STILL NOT ONBOARDED" : "PAPERWORK QUEUE"}
      </div>

      {/* ARJUN — EXACT MATCH-CUT POSITION (left: 250, top: 245) */}
      <div
        style={{
          position: "absolute",
          left: arjunX,
          top: 245,
          zIndex: 14,
        }}
      >
        <ArjunWalker
          scale={1.06}
          desaturated
          stridePhase={stridePhase}
          propType={hasClipboard ? "clipboard" : "none"}
          mood={
            frame < 62
              ? "ready"
              : frame < 320
                ? "confused"
                : "waiting"
          }
        />
        {hasClipboard && frame < 110 && (
          <div
            style={{
              position: "absolute",
              left: 240,
              top: 130,
              backgroundColor: "#FFFFFF",
              border: "3px solid #6B7280",
              borderRadius: 16,
              padding: "8px 16px",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 18,
              color: "#374151",
              transform: `scale(${clipboardPop})`,
              boxShadow: "0 10px 22px rgba(0,0,0,0.12)",
            }}
          >
            Fill all 14 pages!
          </div>
        )}
      </div>

      {/* Grey Reception Desk / Counter for paper piles */}
      <div
        style={{
          position: "absolute",
          left: 590,
          top: 675,
          width: 1180,
          height: 36,
          borderRadius: 14,
          backgroundColor: "#4B5563",
          boxShadow: "0 16px 34px rgba(0,0,0,0.18)",
          zIndex: 8,
        }}
      />

      {/* BEAT 1 (115f): Stack of Printed Forms thuds down */}
      {frame >= 115 && (
        <div
          style={{
            position: "absolute",
            left: 625,
            top: 470,
            width: 240,
            zIndex: 12,
            transform: `translateY(${interpolate(formsDrop, [0, 1], [-280, 0])}px)`,
          }}
        >
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              style={{
                position: idx === 0 ? "relative" : "absolute",
                left: idx * 4,
                top: idx === 0 ? 0 : -idx * 14,
                width: 230,
                height: 185,
                borderRadius: 12,
                backgroundColor: "#F9FAFB",
                border: "3px solid #6B7280",
                boxShadow: "0 10px 22px rgba(0,0,0,0.12)",
                padding: 16,
                transform: `rotate(${(idx % 2 === 0 ? -1 : 1) * 3}deg)`,
              }}
            >
              <div
                style={{
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 17,
                  color: "#374151",
                  marginBottom: 10,
                }}
              >
                PRINTED FORM #{idx + 1}
              </div>
              {[0, 1, 2, 3].map((ln) => (
                <div
                  key={ln}
                  style={{
                    height: 10,
                    borderRadius: 4,
                    backgroundColor: "#D1D5DB",
                    width: ln === 3 ? "55%" : "88%",
                    marginBottom: 10,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      )}

      {/* BEAT 2 (152f): Photocopier spitting out PAN & Aadhaar copies */}
      {frame >= 152 && (
        <div
          style={{
            position: "absolute",
            left: 900,
            top: 410,
            width: 260,
            zIndex: 12,
            transform: `scale(${copierEnter})`,
          }}
        >
          {/* Photocopier body */}
          <div
            style={{
              width: 240,
              height: 265,
              borderRadius: 20,
              backgroundColor: "#6B7280",
              border: "4px solid #374151",
              boxShadow: "0 18px 36px rgba(0,0,0,0.18)",
              padding: 18,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 15, color: "#F3F4F6" }}>
                COPIER
              </span>
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 9999,
                  backgroundColor: frame % 14 < 7 ? "#F59E0B" : "#EF4444",
                }}
              />
            </div>
            <div style={{ height: 12, borderRadius: 6, backgroundColor: "#1F2937" }} />
            <div
              style={{
                backgroundColor: "#E5E7EB",
                borderRadius: 10,
                padding: "10px 12px",
                fontFamily: "Manrope",
                fontWeight: 700,
                fontSize: 15,
                color: "#374151",
              }}
            >
              Copying IDs...
            </div>
          </div>

          {/* Spitting PAN Copy */}
          {frame >= 170 && (
            <div
              style={{
                position: "absolute",
                left: 16,
                top: -78,
                width: 145,
                backgroundColor: "#FFFFFF",
                border: "3px solid #6B7280",
                borderRadius: 10,
                padding: "10px 12px",
                boxShadow: "0 10px 20px rgba(0,0,0,0.12)",
                transform: `translateY(${interpolate(copyOut1, [0, 1], [60, 0])}px) rotate(-6deg)`,
                opacity: interpolate(copyOut1, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
              }}
            >
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 15, color: "#1F2937" }}>
                PAN COPY
              </div>
              <div style={{ height: 8, backgroundColor: "#D1D5DB", borderRadius: 4, marginTop: 6 }} />
            </div>
          )}

          {/* Spitting Aadhaar Copy */}
          {frame >= 186 && (
            <div
              style={{
                position: "absolute",
                right: 0,
                top: -52,
                width: 155,
                backgroundColor: "#FFFFFF",
                border: "3px solid #6B7280",
                borderRadius: 10,
                padding: "10px 12px",
                boxShadow: "0 10px 20px rgba(0,0,0,0.12)",
                transform: `translateY(${interpolate(copyOut2, [0, 1], [60, 0])}px) rotate(7deg)`,
                opacity: interpolate(copyOut2, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
              }}
            >
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 15, color: "#1F2937" }}>
                AADHAAR COPY
              </div>
              <div style={{ height: 8, backgroundColor: "#D1D5DB", borderRadius: 4, marginTop: 6 }} />
            </div>
          )}
        </div>
      )}

      {/* BEAT 3 (208f): Phone with blurry WhatsApp bank passbook photo */}
      {frame >= 208 && (
        <div
          style={{
            position: "absolute",
            left: 1185,
            top: 230,
            width: 260,
            height: 430,
            borderRadius: 34,
            backgroundColor: "#FFFFFF",
            border: "8px solid #374151",
            boxShadow: "0 20px 50px rgba(0,0,0,0.22)",
            padding: "18px 16px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            zIndex: 13,
            transform: `scale(${phonePop})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 16, color: "#374151" }}>
              Chat · HR Desk
            </span>
            <span style={{ fontSize: 14, fontWeight: 700, color: "#EF4444" }}>Blurry</span>
          </div>

          {/* Blurry passbook photo bubble */}
          <div
            style={{
              backgroundColor: "#E5E7EB",
              borderRadius: 16,
              padding: 12,
              border: "2px solid #9CA3AF",
            }}
          >
            <div
              style={{
                height: 155,
                borderRadius: 10,
                backgroundColor: "#D1D5DB",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: 12,
                filter: "blur(1.6px)",
                transform: "rotate(-4deg)",
                border: "2px dashed #6B7280",
              }}
            >
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 17, color: "#374151" }}>
                BANK PASSBOOK
              </div>
              <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: "#4B5563", marginTop: 8 }}>
                A/C 39481??02
              </div>
              <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: "#4B5563" }}>
                IFSC: ????014
              </div>
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 13, color: "#4B5563", marginTop: 8 }}>
              IMG_passbook_blurry.jpg
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#FEE2E2",
              color: "#B91C1C",
              borderRadius: 10,
              padding: "8px 12px",
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 14,
              textAlign: "center",
            }}
          >
            &ldquo;Can&apos;t read IFSC, resend?&rdquo;
          </div>
        </div>
      )}

      {/* BEAT 4 (265f): Swelling manila folder sliding into overflowing filing cabinet */}
      {frame >= 260 && (
        <div
          style={{
            position: "absolute",
            right: 76,
            top: 335,
            zIndex: 13,
          }}
        >
          <FilingCabinet drawerOpenProgress={drawerOpen} scale={1.08} />
        </div>
      )}

      {frame >= 265 && folderSlide < 0.96 && (
        <div
          style={{
            position: "absolute",
            right: 118,
            top: interpolate(folderSlide, [0, 1], [150, 360]),
            width: 190,
            height: 130,
            borderRadius: 14,
            backgroundColor: "#FDE68A",
            border: "4px solid #D97706",
            boxShadow: "0 16px 32px rgba(0,0,0,0.16)",
            padding: 16,
            zIndex: 16,
            transform: `scale(${interpolate(folderSlide, [0, 0.35, 1], [0.85, 1.12, 0.72])}) rotate(-4deg)`,
            opacity: interpolate(folderSlide, [0.75, 1], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 18, color: "#92400E" }}>
            ARJUN_FILE
          </div>
          <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 14, color: "#B45309", marginTop: 6 }}>
            Forms + Copies
          </div>
        </div>
      )}

      {/* FINAL BEAT (318..420f): Calendar flipping Day 1 -> Day 7 + Attendance Blocked */}
      {frame >= 318 && (
        <div
          style={{
            position: "absolute",
            left: 635,
            top: 88,
            display: "flex",
            alignItems: "center",
            gap: 24,
            zIndex: 22,
            transform: `scale(${calPop})`,
          }}
        >
          <div
            style={{
              width: 240,
              borderRadius: 24,
              backgroundColor: "#FFFFFF",
              border: "4px solid #DC2626",
              boxShadow: "0 20px 50px rgba(0,0,0,0.2)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                backgroundColor: "#DC2626",
                color: "#FFFFFF",
                padding: "10px 16px",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 18,
                textAlign: "center",
              }}
            >
              WAITING TO START
            </div>
            <div style={{ padding: "18px 20px", textAlign: "center" }}>
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 54, color: "#111827", lineHeight: 1 }}>
                DAY {dayNumber}
              </div>
              <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 15, color: "#6B7280", marginTop: 6 }}>
                Day 1 → Day 7
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#1F2937",
              border: "3px solid #EF4444",
              borderRadius: 20,
              padding: "18px 26px",
              boxShadow: "0 18px 42px rgba(0,0,0,0.22)",
            }}
          >
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 16, color: "#9CA3AF" }}>
              ATTENDANCE SYSTEM
            </div>
            <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 24, color: "#FCA5A5", marginTop: 4 }}>
              Arjun: Not Added ✕
            </div>
          </div>
        </div>
      )}

      <SceneCaptionPill name="OB Scene 1 caption" variant="grey">
        Day 1 → Day 7 · Still not onboarded
      </SceneCaptionPill>
    </div>
  );
};

export const OB01Problem = Interactive.create({
  Component: OB01ProblemInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
