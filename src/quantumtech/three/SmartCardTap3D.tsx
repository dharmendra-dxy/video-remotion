import { useThree } from "@react-three/fiber";
import React, { useLayoutEffect } from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import {
  RoundedBox3D,
  drawRoundedRect,
  useCanvasTexture,
} from "../../components3d/TrueTym3DPrimitives";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_COLORS } from "../theme";
import { useStaticHtmlImage } from "./useLogoImage";

export const SmartCardTap3D: React.FC<{
  readonly localFrame: number; // 0..135 within Beat 5 second half
  readonly position?: readonly [number, number, number];
  readonly scale?: number;
}> = ({ localFrame, position = [0, -0.05, 0], scale = 0.86 }) => {
  const { fps } = useVideoConfig();

  // Card swings into reader at frame ~28
  const cardSwing = spring({
    frame: Math.max(0, localFrame - 6),
    fps,
    config: { damping: 14, mass: 0.5, stiffness: 150 },
  });

  const isScanned = localFrame >= 28;
  const scanElapsed = Math.max(0, localFrame - 28);
  const logoImg = useStaticHtmlImage("logo/quantumtechdigital_logo.jpeg");
  const { advance } = useThree();

  // Card texture
  const cardTex = useCanvasTexture(
    640,
    400,
    (ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, QT_COLORS.brand);
      grad.addColorStop(1, "#D49B04");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (logoImg) {
        ctx.save();
        drawRoundedRect(ctx, 34, 34, 62, 62, 16);
        ctx.clip();
        ctx.drawImage(logoImg, 34, 34, 62, 62);
        ctx.restore();
      } else {
        ctx.fillStyle = QT_COLORS.ink;
        drawRoundedRect(ctx, 34, 34, 62, 62, 16);
        ctx.fill();
        ctx.fillStyle = QT_COLORS.brand;
        ctx.font = `800 38px "${FONT_LATIN}", sans-serif`;
        ctx.fillText("Q", 49, 78);
      }

      ctx.fillStyle = QT_COLORS.ink;
      ctx.font = `800 28px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("Quantum Tech Digital", 116, 66);
      ctx.font = `600 18px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("SMART RFID GATE CARD", 116, 94);

      // Gold chip graphic
      ctx.fillStyle = "rgba(9,11,12,0.18)";
      drawRoundedRect(ctx, 40, 155, 92, 68, 12);
      ctx.fill();
      ctx.strokeStyle = QT_COLORS.ink;
      ctx.lineWidth = 3;
      drawRoundedRect(ctx, 40, 155, 92, 68, 12);
      ctx.stroke();

      ctx.fillStyle = QT_COLORS.ink;
      ctx.font = `800 32px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("Aarav Sharma", 40, 295);
      ctx.font = `600 22px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("Class 8-A • Roll #01", 40, 336);
    },
    [logoImg],
  );

  useLayoutEffect(() => {
    if (logoImg) {
      advance(performance.now());
    }
  }, [logoImg, advance]);

  // Message notification bubble texture launching off after scan
  const msgTex = useCanvasTexture(
    720,
    220,
    (ctx, w, h) => {
      ctx.fillStyle = "#0C1824";
      drawRoundedRect(ctx, 0, 0, w, h, 32);
      ctx.fill();
      ctx.strokeStyle = QT_COLORS.ok;
      ctx.lineWidth = 6;
      drawRoundedRect(ctx, 3, 3, w - 6, h - 6, 30);
      ctx.stroke();

      ctx.fillStyle = QT_COLORS.ok;
      ctx.beginPath();
      ctx.arc(62, 74, 24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = QT_COLORS.white;
      ctx.font = `800 26px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("✓", 51, 83);

      ctx.fillStyle = QT_COLORS.ok;
      ctx.font = `700 24px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("PARENT ALERT • 08:02 AM", 104, 70);

      ctx.fillStyle = QT_COLORS.white;
      ctx.font = `700 30px "${FONT_DEVANAGARI}", sans-serif`;
      ctx.fillText("गेट पर स्मार्ट कार्ड स्कैन — बच्चा सुरक्षित स्कूल पहुँचा", 40, 148);
    },
    [],
  );

  // Card motion: swings in from left-front toward the reader face
  const cardX = interpolate(cardSwing, [0, 1], [-2.2, -0.18]);
  const cardY = interpolate(cardSwing, [0, 1], [-0.4, 0.25]);
  const cardZ = interpolate(cardSwing, [0, 1], [1.6, 0.42]);
  const cardRotY = interpolate(cardSwing, [0, 1], [-0.55, 0.14]);
  const cardRotZ = interpolate(cardSwing, [0, 1], [0.22, -0.06]);

  // Reader contact nudge
  const tapNudge =
    isScanned && scanElapsed < 14
      ? interpolate(scanElapsed, [0, 5, 14], [0, -0.06, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Expanding NFC green ring
  const ringScale = isScanned
    ? interpolate(scanElapsed, [0, 35], [0.4, 2.3], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.bezier(0.16, 1, 0.3, 1),
      })
    : 0.4;
  const ringOpacity = isScanned
    ? interpolate(scanElapsed, [0, 35], [0.95, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  // Floating parent alert bubble rising from the reader (fits cleanly below headline)
  const msgSpring = spring({
    frame: Math.max(0, localFrame - 38),
    fps,
    config: { damping: 13, mass: 0.45, stiffness: 170 },
  });
  const msgY = interpolate(msgSpring, [0, 1], [0.3, 1.38]);
  const msgScale = interpolate(msgSpring, [0, 1], [0.1, 0.82]);

  return (
    <group position={position} scale={scale}>
      {/* Wall Gate RFID Reader */}
      <group position={[0.45, -0.15, -0.25 + tapNudge]} rotation={[0.06, -0.22, 0]}>
        <RoundedBox3D
          width={1.7}
          height={2.6}
          depth={0.32}
          radius={0.22}
          bevelSize={0.02}
          color="#0F1725"
          roughness={0.35}
          metalness={0.6}
        />
        {/* Sensor Pad */}
        <RoundedBox3D
          width={1.26}
          height={1.26}
          depth={0.04}
          radius={0.16}
          bevelSize={0.008}
          color="#162235"
          position={[0, 0.28, 0.165]}
        />
        {/* LED Indicator Bar */}
        <RoundedBox3D
          width={0.96}
          height={0.14}
          depth={0.05}
          radius={0.05}
          bevelSize={0.005}
          color={isScanned ? QT_COLORS.ok : QT_COLORS.accent}
          emissive={isScanned ? QT_COLORS.ok : QT_COLORS.accent}
          emissiveIntensity={isScanned ? 1.8 : 0.7}
          position={[0, -0.72, 0.17]}
        />
        {/* Expanding OK Green NFC Pulse Ring */}
        {ringOpacity > 0.01 && (
          <mesh position={[0, 0.28, 0.22]} scale={ringScale}>
            <ringGeometry args={[0.48, 0.56, 40]} />
            <meshBasicMaterial
              color={QT_COLORS.ok}
              transparent
              opacity={ringOpacity}
            />
          </mesh>
        )}
      </group>

      {/* Swinging Amber RFID Smart Card */}
      <group
        position={[cardX, cardY, cardZ]}
        rotation={[0.08, cardRotY, cardRotZ]}
      >
        <RoundedBox3D
          width={1.72}
          height={1.08}
          depth={0.05}
          radius={0.1}
          bevelSize={0.008}
          color={QT_COLORS.brand}
          emissive={QT_COLORS.brand}
          emissiveIntensity={0.22}
          roughness={0.3}
          metalness={0.4}
        >
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[1.64, 1.0]} />
            <meshBasicMaterial map={cardTex} />
          </mesh>
        </RoundedBox3D>
      </group>

      {/* Parent Alert Card flying upward from Gate Reader */}
      {isScanned && msgScale > 0.12 && (
        <group position={[0, msgY, 0.65]} scale={msgScale}>
          <RoundedBox3D
            width={3.1}
            height={0.95}
            depth={0.08}
            radius={0.16}
            bevelSize={0.01}
            color="#0C1824"
            emissive={QT_COLORS.ok}
            emissiveIntensity={0.18}
          >
            <mesh position={[0, 0, 0.048]}>
              <planeGeometry args={[3.0, 0.88]} />
              <meshBasicMaterial map={msgTex} />
            </mesh>
          </RoundedBox3D>
        </group>
      )}
    </group>
  );
};
