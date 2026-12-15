import React, { useEffect, useMemo } from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import * as THREE from "three";
import {
  RoundedBox3D,
  drawRoundedRect,
  useCanvasTexture,
} from "../../components3d/TrueTym3DPrimitives";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_BLUE_COLORS } from "../theme";

/**
 * Beat 5 (0:25 - 0:33): Trust line — Direct UPI QR -> School's Own Bank Account.
 * Animated 3D blue flow stream + traveling payment orbs.
 * An intermediary node appears in the middle, gets stamped with a red X,
 * and vanishes completely ("बीच में कोई नहीं").
 */
export const QrMoneyFlow3D: React.FC<{
  readonly localFrame: number; // 0..240
}> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  const cardEnter = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, mass: 0.6, stiffness: 130 },
  });

  // Flow stream draws from QR (-1.32) -> School Bank (+1.32) over frames 34..125
  const flowProgress = interpolate(localFrame, [34, 125], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Intermediary node appears, gets red X at frame 195 (~33s "बीच में कोई नहीं"), shrinks away by frame 228
  const xStampSpring = spring({
    frame: Math.max(0, localFrame - 195),
    fps,
    config: { damping: 12, mass: 0.4, stiffness: 200 },
  });
  const middlemanScale = interpolate(localFrame, [212, 230], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 1, 1),
  });

  // Curved 3D flow tube from left QR card to right Bank card
  const flowCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.15, 0.35, 0.15),
        new THREE.Vector3(-0.35, 0.72, 0.35),
        new THREE.Vector3(0.4, 0.72, 0.35),
        new THREE.Vector3(1.15, 0.35, 0.15),
      ]),
    [],
  );

  const tubeGeo = useMemo(
    () => new THREE.TubeGeometry(flowCurve, 64, 0.055, 12, false),
    [flowCurve],
  );

  useEffect(() => {
    return () => {
      tubeGeo.dispose();
    };
  }, [tubeGeo]);

  // Animate tube drawRange deterministically
  const totalIndexCount = tubeGeo.index ? tubeGeo.index.count : 0;
  tubeGeo.setDrawRange(0, Math.floor(totalIndexCount * flowProgress));

  // QR Card Canvas Texture
  const qrTex = useCanvasTexture(
    480,
    540,
    (ctx, w, h) => {
      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = QT_BLUE_COLORS.brand;
      ctx.fillRect(0, 0, w, 92);

      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 28px "${FONT_LATIN}", sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("PARENT UPI PAY", w / 2, 58);

      // Stylized QR matrix box
      ctx.fillStyle = "#EFF6FF";
      drawRoundedRect(ctx, 76, 124, w - 152, w - 152, 24);
      ctx.fill();
      ctx.strokeStyle = QT_BLUE_COLORS.brand;
      ctx.lineWidth = 4;
      drawRoundedRect(ctx, 76, 124, w - 152, w - 152, 24);
      ctx.stroke();

      // Deterministic QR finder squares + modules
      const cell = 24;
      const startX = 104;
      const startY = 152;
      const pattern = [
        [1, 1, 1, 0, 1, 0, 1, 1, 1],
        [1, 0, 1, 0, 0, 1, 1, 0, 1],
        [1, 1, 1, 0, 1, 0, 1, 1, 1],
        [0, 0, 0, 1, 0, 1, 0, 0, 0],
        [1, 0, 1, 1, 1, 0, 1, 1, 0],
        [0, 1, 0, 0, 1, 1, 0, 0, 1],
        [1, 1, 1, 0, 1, 0, 1, 0, 1],
        [1, 0, 1, 0, 0, 1, 0, 1, 0],
        [1, 1, 1, 0, 1, 1, 1, 0, 1],
      ];
      pattern.forEach((row, r) => {
        row.forEach((val, c) => {
          if (val) {
            ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
            ctx.fillRect(startX + c * (cell + 6), startY + r * (cell + 6), cell, cell);
          }
        });
      });

      ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
      ctx.font = `800 32px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("₹ 4,200 • UPI", w / 2, 488);
      ctx.textAlign = "left";
    },
    [],
  );

  // School Bank Card Texture
  const bankTex = useCanvasTexture(
    480,
    540,
    (ctx, w, h) => {
      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = QT_BLUE_COLORS.ok;
      ctx.fillRect(0, 0, w, 92);

      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 26px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("स्कूल का अपना खाता", w / 2, 58);

      // Bank Building Vector drawn on canvas
      ctx.fillStyle = "#EFF6FF";
      ctx.beginPath();
      ctx.arc(w / 2, 248, 108, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = QT_BLUE_COLORS.brand;
      // Roof triangle
      ctx.beginPath();
      ctx.moveTo(w / 2, 166);
      ctx.lineTo(w / 2 - 78, 212);
      ctx.lineTo(w / 2 + 78, 212);
      ctx.closePath();
      ctx.fill();
      // Columns
      [-48, -16, 16, 48].forEach((ox) => {
        ctx.fillRect(w / 2 + ox - 8, 222, 16, 68);
      });
      // Base
      ctx.fillRect(w / 2 - 76, 294, 152, 18);

      ctx.fillStyle = QT_BLUE_COLORS.ink;
      ctx.font = `800 30px "${FONT_DEVANAGARI}", sans-serif`;
      ctx.fillText("सीधा बैंक में जमा", w / 2, 412);

      ctx.fillStyle = "#DCFCE7";
      drawRoundedRect(ctx, 64, 444, w - 128, 58, 18);
      ctx.fill();
      ctx.fillStyle = QT_BLUE_COLORS.ok;
      ctx.font = `800 24px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("100% DIRECT ✓", w / 2, 482);
      ctx.textAlign = "left";
    },
    [],
  );

  // Payment orbs traveling continuously along the direct curve once flow completes
  const orbPositions = [0, 0.33, 0.66].map((offset) => {
    const t = ((localFrame * 0.018 + offset) % 1) * Math.min(1, flowProgress * 1.15);
    return flowCurve.getPointAt(t);
  });

  const swayY = Math.sin(localFrame * 0.04) * 0.05;

  return (
    <group
      position={[0, 0.14 + swayY, 0]}
      scale={interpolate(cardEnter, [0, 1], [0.8, 0.94])}
    >
      {/* Left: Parent UPI QR Card */}
      <group position={[-1.32, 0.05, 0]} rotation={[0.04, 0.22, 0]}>
        <RoundedBox3D
          width={1.6}
          height={1.86}
          depth={0.14}
          radius={0.16}
          color={QT_BLUE_COLORS.brand}
          emissive={QT_BLUE_COLORS.brand}
          emissiveIntensity={0.18}
        >
          <mesh position={[0, 0, 0.075]}>
            <planeGeometry args={[1.48, 1.72]} />
            <meshBasicMaterial map={qrTex} />
          </mesh>
        </RoundedBox3D>
      </group>

      {/* Right: School's Own Bank Account Card */}
      <group position={[1.32, 0.05, 0]} rotation={[0.04, -0.22, 0]}>
        <RoundedBox3D
          width={1.6}
          height={1.86}
          depth={0.14}
          radius={0.16}
          color={QT_BLUE_COLORS.ok}
          emissive={QT_BLUE_COLORS.ok}
          emissiveIntensity={0.18}
        >
          <mesh position={[0, 0, 0.075]}>
            <planeGeometry args={[1.48, 1.72]} />
            <meshBasicMaterial map={bankTex} />
          </mesh>
        </RoundedBox3D>
      </group>

      {/* Glowing Direct Blue Tube from QR -> School Bank */}
      {flowProgress > 0.02 && (
        <mesh geometry={tubeGeo}>
          <meshStandardMaterial
            color={QT_BLUE_COLORS.brandBright}
            emissive={QT_BLUE_COLORS.accentLight}
            emissiveIntensity={0.65}
            roughness={0.2}
          />
        </mesh>
      )}

      {/* Traveling Payment Orbs */}
      {flowProgress > 0.35 &&
        orbPositions.map((pt, idx) => (
          <mesh key={idx} position={[pt.x, pt.y, pt.z]}>
            <sphereGeometry args={[0.1, 20, 20]} />
            <meshStandardMaterial
              color={QT_BLUE_COLORS.accentLight}
              emissive={QT_BLUE_COLORS.brandBright}
              emissiveIntensity={0.9}
            />
          </mesh>
        ))}

      {/* Eliminated Intermediary / Middleman Node (lower path) */}
      {middlemanScale > 0.02 && (
        <group position={[0, -1.05, 0.2]} scale={middlemanScale}>
          <RoundedBox3D
            width={1.35}
            height={0.62}
            depth={0.12}
            radius={0.12}
            color="#E2E8F0"
          />
          {/* Red X stamp slamming onto the middleman */}
          {localFrame >= 195 && (
            <group
              position={[0, 0, 0.14]}
              scale={interpolate(xStampSpring, [0, 1], [1.8, 1])}
            >
              <mesh rotation={[0, 0, Math.PI / 4]}>
                <boxGeometry args={[0.78, 0.13, 0.08]} />
                <meshStandardMaterial
                  color={QT_BLUE_COLORS.danger}
                  emissive={QT_BLUE_COLORS.danger}
                  emissiveIntensity={0.35}
                />
              </mesh>
              <mesh rotation={[0, 0, -Math.PI / 4]}>
                <boxGeometry args={[0.78, 0.13, 0.08]} />
                <meshStandardMaterial
                  color={QT_BLUE_COLORS.danger}
                  emissive={QT_BLUE_COLORS.danger}
                  emissiveIntensity={0.35}
                />
              </mesh>
            </group>
          )}
        </group>
      )}
    </group>
  );
};
