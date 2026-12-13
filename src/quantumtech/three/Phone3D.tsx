import { useThree } from "@react-three/fiber";
import React, { useLayoutEffect } from "react";
import { Easing, interpolate } from "remotion";
import {
  RoundedBox3D,
  drawRoundedRect,
  useCanvasTexture,
} from "../../components3d/TrueTym3DPrimitives";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_COLORS } from "../theme";
import { useStaticHtmlImage } from "./useLogoImage";

export type PhoneScreenMode = "attendanceTap" | "statusBoard" | "hindiSimple";

const STUDENTS = [
  { roll: "01", name: "Aarav Sharma", status: "P" },
  { roll: "02", name: "Ananya Verma", status: "P" },
  { roll: "03", name: "Kabir Singh", status: "TARGET" },
  { roll: "04", name: "Priya Patel", status: "P" },
  { roll: "05", name: "Rohan Gupta", status: "LATE" },
  { roll: "06", name: "Meera Joshi", status: "P" },
] as const;

export const Phone3D: React.FC<{
  readonly mode: PhoneScreenMode;
  readonly localFrame: number;
  readonly idleAmplitude?: number;
  readonly tapAtFrame?: number;
  readonly position?: readonly [number, number, number];
  readonly rotation?: readonly [number, number, number];
  readonly scale?: number;
}> = ({
  mode,
  localFrame,
  idleAmplitude = 0.7,
  tapAtFrame = 42,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
}) => {
  const isTapped = mode === "attendanceTap" && localFrame >= tapAtFrame;
  const tapDelta = localFrame - tapAtFrame;

  const rippleRadius =
    mode === "attendanceTap" && tapDelta >= 0 && tapDelta <= 28
      ? interpolate(tapDelta, [0, 28], [12, 220], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        })
      : 0;

  const rippleAlpha =
    mode === "attendanceTap" && tapDelta >= 0 && tapDelta <= 28
      ? interpolate(tapDelta, [0, 28], [0.85, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Physical press nudge (-0.04 units back on tap)
  const pressZ =
    mode === "attendanceTap" && tapDelta >= 0 && tapDelta <= 12
      ? interpolate(tapDelta, [0, 4, 12], [0, -0.055, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Quantize animation step slightly for crisp CanvasTexture redraws
  const stepFrame = Math.floor(localFrame / 2);
  const logoImg = useStaticHtmlImage("logo/quantumtechdigital_logo.jpeg");
  const { advance } = useThree();

  const screenTex = useCanvasTexture(
    720,
    1520,
    (ctx, w, h) => {
      // Dark Quantum Tech Digital UI background
      ctx.fillStyle = "#060B12";
      ctx.fillRect(0, 0, w, h);

      // Top status bar + Notch clearance
      ctx.fillStyle = "#0D1522";
      drawRoundedRect(ctx, 24, 58, w - 48, 160, 32);
      ctx.fill();

      // Brand header logo
      if (logoImg) {
        ctx.save();
        drawRoundedRect(ctx, 50, 80, 50, 50, 12);
        ctx.clip();
        ctx.drawImage(logoImg, 50, 80, 50, 50);
        ctx.restore();
      } else {
        ctx.fillStyle = QT_COLORS.brand;
        drawRoundedRect(ctx, 50, 82, 46, 46, 12);
        ctx.fill();
        ctx.fillStyle = QT_COLORS.ink;
        ctx.font = `800 28px "${FONT_LATIN}", sans-serif`;
        ctx.fillText("Q", 62, 115);
      }

      ctx.fillStyle = QT_COLORS.white;
      ctx.font = `700 26px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("Quantum Tech Digital", 114, 104);

      ctx.fillStyle = QT_COLORS.accent;
      ctx.font = `600 18px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("School Management Platform", 114, 130);

      // Class selector bar
      ctx.fillStyle = "#131F31";
      drawRoundedRect(ctx, 50, 148, w - 100, 50, 16);
      ctx.fill();

      ctx.fillStyle = QT_COLORS.brand;
      ctx.font = `700 22px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
      ctx.fillText(
        mode === "hindiSimple" ? "कक्षा 8-A • आज की हाज़िरी" : "Class 8-A • Attendance",
        72,
        180,
      );

      ctx.fillStyle = QT_COLORS.ok;
      ctx.font = `700 18px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("LIVE", w - 132, 179);

      if (mode === "hindiSimple") {
        // Super simple Hindi teacher-friendly UI
        const cards = [
          { title: "1. कक्षा चुनें", sub: "Class 8-A • 42 छात्र", done: true },
          { title: "2. एक टैप में हाज़िरी", sub: "39 उपस्थित • 2 अनुपस्थित • 1 लेट", done: true },
          { title: "3. पैरेंट्स को तुरंत खबर", sub: "WhatsApp व ऐप अलर्ट भेजा गया ✓", done: true },
        ];
        cards.forEach((c, i) => {
          const cy = 245 + i * 240;
          ctx.fillStyle = "#0F1927";
          drawRoundedRect(ctx, 36, cy, w - 72, 206, 28);
          ctx.fill();

          ctx.strokeStyle = i === 2 ? QT_COLORS.ok : "rgba(248,194,13,0.35)";
          ctx.lineWidth = 3;
          drawRoundedRect(ctx, 36, cy, w - 72, 206, 28);
          ctx.stroke();

          ctx.fillStyle = QT_COLORS.brand;
          ctx.font = `800 34px "${FONT_DEVANAGARI}", sans-serif`;
          ctx.fillText(c.title, 70, cy + 72);

          ctx.fillStyle = "#DCE5F2";
          ctx.font = `600 25px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
          ctx.fillText(c.sub, 70, cy + 128);

          ctx.fillStyle = QT_COLORS.ok;
          drawRoundedRect(ctx, w - 140, cy + 44, 68, 42, 21);
          ctx.fill();
          ctx.fillStyle = QT_COLORS.ink;
          ctx.font = `800 22px "${FONT_LATIN}", sans-serif`;
          ctx.fillText("OK", w - 122, cy + 72);
        });

        // Bottom Hindi assurance banner
        ctx.fillStyle = QT_COLORS.brand;
        drawRoundedRect(ctx, 36, 1020, w - 72, 175, 30);
        ctx.fill();
        ctx.fillStyle = QT_COLORS.ink;
        ctx.font = `800 34px "${FONT_DEVANAGARI}", sans-serif`;
        ctx.fillText("100% हिंदी में आसान इंटरफ़ेस", 74, 1094);
        ctx.font = `600 24px "${FONT_DEVANAGARI}", sans-serif`;
        ctx.fillText("न कंप्यूटर, न किसी ट्रेनिंग की ज़रूरत", 74, 1148);
      } else {
        // Student Attendance List
        STUDENTS.forEach((st, idx) => {
          const rowY = 238 + idx * 154;
          const isTarget = st.status === "TARGET";
          const showAbsent = isTarget && (isTapped || mode === "statusBoard");
          const isLate = st.status === "LATE";

          ctx.fillStyle = isTarget && showAbsent ? "#231218" : "#0E1725";
          drawRoundedRect(ctx, 32, rowY, w - 64, 130, 24);
          ctx.fill();

          if (isTarget) {
            ctx.strokeStyle = showAbsent ? QT_COLORS.danger : QT_COLORS.brand;
            ctx.lineWidth = 3;
            drawRoundedRect(ctx, 32, rowY, w - 64, 130, 24);
            ctx.stroke();
          }

          // Roll badge
          ctx.fillStyle = "#19263A";
          drawRoundedRect(ctx, 54, rowY + 30, 68, 68, 18);
          ctx.fill();
          ctx.fillStyle = QT_COLORS.muted;
          ctx.font = `700 24px "${FONT_LATIN}", sans-serif`;
          ctx.fillText(st.roll, 73, rowY + 73);

          // Student name
          ctx.fillStyle = QT_COLORS.white;
          ctx.font = `700 29px "${FONT_LATIN}", sans-serif`;
          ctx.fillText(st.name, 144, rowY + 62);

          ctx.fillStyle = "#8DA1B9";
          ctx.font = `500 21px "${FONT_LATIN}", sans-serif`;
          ctx.fillText("Parent Linked • WhatsApp", 144, rowY + 98);

          // Status Pill
          const pillColor = showAbsent
            ? QT_COLORS.danger
            : isLate
              ? QT_COLORS.brand
              : QT_COLORS.ok;
          const pillLabel = showAbsent ? "ABSENT" : isLate ? "LATE" : "PRESENT";

          ctx.fillStyle = pillColor;
          drawRoundedRect(ctx, w - 210, rowY + 36, 152, 56, 28);
          ctx.fill();

          ctx.fillStyle = isLate ? QT_COLORS.ink : QT_COLORS.white;
          ctx.font = `800 22px "${FONT_LATIN}", sans-serif`;
          ctx.fillText(pillLabel, w - 184, rowY + 72);

          // Tap ripple right over Kabir Singh's Absent toggle
          if (isTarget && rippleAlpha > 0.01) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(w - 134, rowY + 64, rippleRadius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(248, 194, 13, ${rippleAlpha})`;
            ctx.lineWidth = 8;
            ctx.stroke();
            ctx.restore();
          }
        });

        // Bottom CTA / Parent Alert sent toast
        const alertSent = isTapped || mode === "statusBoard";
        ctx.fillStyle = alertSent ? QT_COLORS.ok : QT_COLORS.brand;
        drawRoundedRect(ctx, 32, 1210, w - 64, 120, 28);
        ctx.fill();

        ctx.fillStyle = QT_COLORS.ink;
        ctx.font = `800 30px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
        ctx.fillText(
          alertSent
            ? "✓ पैरेंट को WhatsApp अलर्ट भेजा गया!"
            : "Save & Notify Parents Instantly",
          64,
          1280,
        );

        // Footer bar
        ctx.fillStyle = "#64748B";
        ctx.font = `600 20px "${FONT_LATIN}", sans-serif`;
        ctx.fillText("Quantum Tech Digital • School Management Platform", 90, 1410);
      }

      // Home indicator bar
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      drawRoundedRect(ctx, w / 2 - 110, h - 38, 220, 10, 5);
      ctx.fill();
    },
    [mode, isTapped, stepFrame, rippleRadius, rippleAlpha, logoImg],
  );

  useLayoutEffect(() => {
    if (logoImg) {
      advance(performance.now());
    }
  }, [logoImg, advance]);

  // Idle yaw & pitch from slow sine scaled by emotion
  const yawIdle = Math.sin(localFrame * 0.045) * 0.07 * idleAmplitude;
  const pitchIdle = Math.cos(localFrame * 0.035) * 0.035 * idleAmplitude;

  return (
    <group
      position={[position[0], position[1], position[2] + pressZ]}
      rotation={[rotation[0] + pitchIdle, rotation[1] + yawIdle, rotation[2]]}
      scale={scale}
    >
      {/* Amber emissive rim frame */}
      <RoundedBox3D
        width={2.16}
        height={4.46}
        depth={0.18}
        radius={0.3}
        bevelSize={0.025}
        color={QT_COLORS.brand}
        emissive={QT_COLORS.brand}
        emissiveIntensity={0.42}
        roughness={0.3}
        metalness={0.65}
      />

      {/* Near-black phone chassis */}
      <RoundedBox3D
        width={2.1}
        height={4.4}
        depth={0.22}
        radius={0.28}
        bevelSize={0.025}
        color="#0B0F17"
        roughness={0.28}
        metalness={0.75}
      />

      {/* Active high-DPI app screen */}
      <mesh position={[0, 0, 0.118]}>
        <planeGeometry args={[1.9, 4.06]} />
        <meshBasicMaterial map={screenTex} />
      </mesh>

      {/* Dynamic Island / Speaker pill */}
      <RoundedBox3D
        width={0.44}
        height={0.08}
        depth={0.02}
        radius={0.04}
        bevelSize={0.003}
        color="#04070C"
        position={[0, 1.94, 0.125]}
      />
    </group>
  );
};
