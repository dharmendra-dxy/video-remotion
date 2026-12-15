import { useThree } from "@react-three/fiber";
import React, { useLayoutEffect } from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import {
  RoundedBox3D,
  drawRoundedRect,
  useCanvasTexture,
} from "../../components3d/TrueTym3DPrimitives";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_BLUE_COLORS } from "../theme";
import { useStaticHtmlImage } from "./useLogoImage";

const FEE_ROWS = [
  { cls: "Class 8-A • Aarav", amt: "₹4,200", status: "PAID" },
  { cls: "Class 6-B • Diya", amt: "₹3,800", status: "TARGET" },
  { cls: "Class 9-A • Kabir", amt: "₹4,500", status: "DUE" },
  { cls: "Class 5-C • Priya", amt: "₹3,400", status: "PAID" },
  { cls: "Class 7-A • Rohan", amt: "₹4,000", status: "DUE" },
] as const;

/**
 * Beat 4 (0:17 - 0:25): White & Royal Blue 3D Hero Phone displaying
 * Quantum Tech Digital Fee Payments UI, auto-generating & ejecting a 3D receipt.
 */
export const PhoneFees3D: React.FC<{
  readonly localFrame: number; // 0..240
  readonly idleAmplitude?: number;
  readonly position?: readonly [number, number, number];
  readonly rotation?: readonly [number, number, number];
  readonly scale?: number;
}> = ({
  localFrame,
  idleAmplitude = 0.8,
  position = [0, 0.08, 0],
  rotation = [0.04, -0.14, 0],
  scale = 0.72,
}) => {
  const { fps } = useVideoConfig();
  const logoImg = useStaticHtmlImage("logo/quantumtechdigital_logo.jpeg");
  const { advance } = useThree();

  // Payment recorded + receipt prints out starting frame 98 (~20.95s "रसीद अपने आप")
  const isPaid = localFrame >= 98;
  const printProgress = spring({
    frame: Math.max(0, localFrame - 100),
    fps,
    config: { damping: 16, mass: 0.5, stiffness: 140 },
  });

  // Smooth list scroll inside screen
  const scrollOffset = interpolate(localFrame, [24, 170], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 0.8, 0.35, 1),
  });

  const stepFrame = Math.floor(localFrame / 2);

  const screenTex = useCanvasTexture(
    720,
    1520,
    (ctx, w, h) => {
      // Crisp White & Ice Blue App UI
      ctx.fillStyle = "#F8FAFF";
      ctx.fillRect(0, 0, w, h);

      // Royal Blue Header Card
      ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
      drawRoundedRect(ctx, 24, 52, w - 48, 224, 34);
      ctx.fill();

      // Brand header logo
      if (logoImg) {
        ctx.save();
        drawRoundedRect(ctx, 50, 78, 52, 52, 12);
        ctx.clip();
        ctx.drawImage(logoImg, 50, 78, 52, 52);
        ctx.restore();
      } else {
        ctx.fillStyle = QT_BLUE_COLORS.accentLight;
        drawRoundedRect(ctx, 50, 78, 52, 52, 12);
        ctx.fill();
      }

      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 26px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("Quantum Tech Digital", 118, 102);

      ctx.fillStyle = "#93C5FD";
      ctx.font = `600 18px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("School Management Platform", 118, 128);

      // Summary Bar inside blue header
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      drawRoundedRect(ctx, 48, 152, w - 96, 102, 22);
      ctx.fill();

      ctx.fillStyle = "#BFDBFE";
      ctx.font = `600 20px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
      ctx.fillText("आज की फीस कलेक्शन • 1-Sec Defaulter List", 70, 188);

      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 38px "${FONT_LATIN}", sans-serif`;
      ctx.fillText(isPaid ? "₹ 4,82,200" : "₹ 4,78,400", 70, 236);

      ctx.fillStyle = "#38BDF8";
      ctx.font = `800 22px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("14 PENDING", w - 210, 232);

      // Fee rows (clipped area)
      ctx.save();
      ctx.beginPath();
      ctx.rect(24, 296, w - 48, 860);
      ctx.clip();

      FEE_ROWS.forEach((row, idx) => {
        const ry = 308 + idx * 174 - scrollOffset * 0.6;
        const isTarget = row.status === "TARGET";
        const rowPaid = row.status === "PAID" || (isTarget && isPaid);

        ctx.fillStyle = QT_BLUE_COLORS.white;
        drawRoundedRect(ctx, 32, ry, w - 64, 150, 26);
        ctx.fill();

        ctx.strokeStyle =
          isTarget && isPaid
            ? QT_BLUE_COLORS.ok
            : isTarget
              ? QT_BLUE_COLORS.brandBright
              : QT_BLUE_COLORS.borderBlue;
        ctx.lineWidth = isTarget ? 4 : 2.5;
        drawRoundedRect(ctx, 32, ry, w - 64, 150, 26);
        ctx.stroke();

        // Class + Name
        ctx.fillStyle = QT_BLUE_COLORS.ink;
        ctx.font = `700 28px "${FONT_LATIN}", sans-serif`;
        ctx.fillText(row.cls, 60, ry + 56);

        ctx.fillStyle = QT_BLUE_COLORS.muted;
        ctx.font = `600 23px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
        ctx.fillText(
          rowPaid ? "✓ ऑटो रसीद WhatsApp पर भेजी गई" : "UPI / Cash • रिमाइंडर तैयार",
          60,
          ry + 104,
        );

        // Amount
        ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
        ctx.font = `800 30px "${FONT_LATIN}", sans-serif`;
        ctx.fillText(row.amt, w - 194, ry + 58);

        // Status Pill
        ctx.fillStyle = rowPaid ? "#DCFCE7" : "#DBEAFE";
        drawRoundedRect(ctx, w - 200, ry + 78, 144, 48, 24);
        ctx.fill();

        ctx.fillStyle = rowPaid ? QT_BLUE_COLORS.ok : QT_BLUE_COLORS.brand;
        ctx.font = `800 20px "${FONT_LATIN}", sans-serif`;
        ctx.fillText(rowPaid ? "PAID ✓" : "REMIND", w - 172, ry + 110);
      });

      ctx.restore();

      // Bottom Action Pill inside phone
      ctx.fillStyle = QT_BLUE_COLORS.brand;
      drawRoundedRect(ctx, 32, 1200, w - 64, 124, 30);
      ctx.fill();

      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 28px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
      ctx.fillText(
        isPaid
          ? "✓ रसीद प्रिंट + WhatsApp रिमाइंडर भेजे गए"
          : "1-Second Defaulter List & Auto Receipt",
        64,
        1272,
      );

      ctx.fillStyle = QT_BLUE_COLORS.muted;
      ctx.font = `600 19px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("Quantum Tech Digital • School Management Platform", 92, 1396);

      // Home indicator
      ctx.fillStyle = "rgba(15, 23, 42, 0.25)";
      drawRoundedRect(ctx, w / 2 - 110, h - 38, 220, 10, 5);
      ctx.fill();
    },
    [isPaid, stepFrame, scrollOffset, logoImg],
  );

  // Printed 3D Receipt sliding out from the side of the phone
  const receiptTex = useCanvasTexture(
    480,
    560,
    (ctx, w, h) => {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = QT_BLUE_COLORS.brand;
      ctx.fillRect(0, 0, w, 96);

      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 28px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
      ctx.fillText("ऑटो फीस रसीद ✓", 34, 62);

      ctx.fillStyle = QT_BLUE_COLORS.ink;
      ctx.font = `700 24px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("Receipt #QTD-0842", 34, 152);
      ctx.fillText("Diya • Class 6-B", 34, 198);

      ctx.strokeStyle = "#CBD5E1";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(34, 232);
      ctx.lineTo(w - 34, 232);
      ctx.stroke();

      ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
      ctx.font = `800 54px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("₹ 3,800", 34, 316);

      ctx.fillStyle = "#DCFCE7";
      drawRoundedRect(ctx, 34, 360, w - 68, 76, 18);
      ctx.fill();
      ctx.fillStyle = QT_BLUE_COLORS.ok;
      ctx.font = `800 26px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("PAID • AUTO SYNCED", 64, 408);

      ctx.fillStyle = QT_BLUE_COLORS.muted;
      ctx.font = `600 18px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("Quantum Tech Digital", 34, 502);
    },
    [],
  );

  useLayoutEffect(() => {
    if (logoImg) {
      advance(performance.now());
    }
  }, [logoImg, advance]);

  const yawIdle = Math.sin(localFrame * 0.045) * 0.07 * idleAmplitude;
  const pitchIdle = Math.cos(localFrame * 0.035) * 0.035 * idleAmplitude;

  const receiptX = interpolate(printProgress, [0, 1], [0.2, 1.38]);
  const receiptRotZ = interpolate(printProgress, [0, 1], [0, -0.06]);

  return (
    <group
      position={position}
      rotation={[rotation[0] + pitchIdle, rotation[1] + yawIdle, rotation[2]]}
      scale={scale}
    >
      {/* Royal Blue metallic rim */}
      <RoundedBox3D
        width={2.18}
        height={4.48}
        depth={0.18}
        radius={0.3}
        bevelSize={0.025}
        color={QT_BLUE_COLORS.brand}
        emissive={QT_BLUE_COLORS.brand}
        emissiveIntensity={0.28}
        roughness={0.25}
        metalness={0.55}
      />

      {/* Crisp White Ceramic Phone Chassis */}
      <RoundedBox3D
        width={2.1}
        height={4.4}
        depth={0.22}
        radius={0.28}
        bevelSize={0.025}
        color="#F8FAFF"
        roughness={0.22}
        metalness={0.18}
      />

      {/* High-DPI App Screen */}
      <mesh position={[0, 0, 0.118]}>
        <planeGeometry args={[1.9, 4.06]} />
        <meshBasicMaterial map={screenTex} />
      </mesh>

      {/* Dynamic Island Pill */}
      <RoundedBox3D
        width={0.44}
        height={0.08}
        depth={0.02}
        radius={0.04}
        bevelSize={0.003}
        color="#0F172A"
        position={[0, 1.94, 0.125]}
      />

      {/* Auto-printed 3D Receipt Card sliding smoothly out to the right */}
      {isPaid && printProgress > 0.05 && (
        <group position={[receiptX, 0.45, -0.05]} rotation={[0, 0.1, receiptRotZ]}>
          <RoundedBox3D
            width={1.38}
            height={1.62}
            depth={0.04}
            radius={0.08}
            color="#FFFFFF"
          >
            <mesh position={[0, 0, 0.024]}>
              <planeGeometry args={[1.3, 1.54]} />
              <meshBasicMaterial map={receiptTex} />
            </mesh>
          </RoundedBox3D>
        </group>
      )}
    </group>
  );
};
