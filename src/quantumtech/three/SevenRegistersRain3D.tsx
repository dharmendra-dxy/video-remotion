import React, { useMemo } from "react";
import { interpolate, random, spring, useVideoConfig } from "remotion";
import * as THREE from "three";
import {
  RoundedBox3D,
  drawRoundedRect,
  useCanvasTexture,
} from "../../components3d/TrueTym3DPrimitives";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_BLUE_COLORS } from "../theme";
import { RegisterStack3D } from "./RegisterStack3D";

const RAIN_COUNT = 55;

/**
 * Reel 4 Beat 1: 7 School Registers stacked on a desk under deterministic 3D rain drops.
 */
export const SevenRegistersRain3D: React.FC<{
  readonly localFrame: number;
}> = ({ localFrame }) => {
  const drops = useMemo(
    () =>
      Array.from({ length: RAIN_COUNT }).map((_, i) => ({
        x: (random(`rain-x-${i}`) - 0.5) * 5.0,
        z: (random(`rain-z-${i}`) - 0.5) * 3.8,
        yOffset: random(`rain-y-${i}`) * 5.0,
        speed: 0.14 + random(`rain-s-${i}`) * 0.08,
      })),
    [],
  );

  // Expanding wet ink ring on top register
  const puddleRadius = interpolate(localFrame, [15, 110], [0.1, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <group>
      <RegisterStack3D
        localFrame={localFrame}
        dissolveProgress={0}
        position={[0, -0.35, 0]}
        deskColor="#DCE7F7"
        blendingMode={THREE.NormalBlending}
      />

      {/* Wet water/ink puddle expanding on top register */}
      {localFrame >= 12 && (
        <mesh position={[0.1, 0.25, 0.1]} rotation={[-Math.PI / 2, 0, 0]} scale={puddleRadius}>
          <circleGeometry args={[0.7, 32]} />
          <meshBasicMaterial color={QT_BLUE_COLORS.brand} transparent opacity={0.38} />
        </mesh>
      )}

      {/* Deterministic falling 3D rain streaks kept cleanly below headline */}
      {drops.map((d, i) => {
        const rawY = 1.65 - ((d.yOffset + localFrame * d.speed) % 3.4);
        return (
          <mesh key={i} position={[d.x, rawY, d.z]}>
            <cylinderGeometry args={[0.018, 0.018, 0.34, 6]} />
            <meshBasicMaterial color={QT_BLUE_COLORS.accent} transparent opacity={0.62} />
          </mesh>
        );
      })}
    </group>
  );
};

/**
 * Reel 4 Beat 5: 3D Royal Blue Security Shield + Orbiting Daily Backup Ring.
 */
export const ShieldAudit3D: React.FC<{
  readonly localFrame: number;
}> = ({ localFrame }) => {
  const { fps } = useVideoConfig();
  const pop = spring({ frame: localFrame, fps, config: { damping: 14, mass: 0.5, stiffness: 150 } });

  const shieldTex = useCanvasTexture(
    460,
    540,
    (ctx, w, h) => {
      ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = QT_BLUE_COLORS.accentLight;
      ctx.beginPath();
      ctx.arc(w / 2, 185, 86, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
      ctx.font = `800 84px "${FONT_LATIN}", sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("✓", w / 2, 214);

      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 36px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
      ctx.fillText("रोज़ का ऑटो बैकअप", w / 2, 355);

      ctx.fillStyle = "#93C5FD";
      ctx.font = `700 24px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("100% ENCRYPTED & SAFE", w / 2, 415);
      ctx.textAlign = "left";
    },
    [],
  );

  const yaw = Math.sin(localFrame * 0.04) * 0.14;

  return (
    <group
      position={[0, 0.42, 0]}
      rotation={[0.05, yaw, 0]}
      scale={interpolate(pop, [0, 1], [0.45, 0.72])}
    >
      <RoundedBox3D
        width={2.2}
        height={2.5}
        depth={0.22}
        radius={0.42}
        color={QT_BLUE_COLORS.brand}
        emissive={QT_BLUE_COLORS.brand}
        emissiveIntensity={0.22}
      >
        <mesh position={[0, 0, 0.118]}>
          <planeGeometry args={[1.98, 2.28]} />
          <meshBasicMaterial map={shieldTex} />
        </mesh>
      </RoundedBox3D>

      {/* Orbiting cyan backup halo */}
      <mesh rotation={[0.45, localFrame * 0.04, 0]}>
        <torusGeometry args={[1.55, 0.045, 16, 48]} />
        <meshStandardMaterial
          color={QT_BLUE_COLORS.accentLight}
          emissive={QT_BLUE_COLORS.brandBright}
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
};

/**
 * Reel 5 Beat 1: Open 3D Enquiry Register showing 10 walk-in rows & 0 calls made.
 */
export const EnquiryDesk3D: React.FC<{
  readonly localFrame: number;
}> = ({ localFrame }) => {
  const { fps } = useVideoConfig();
  const pop = spring({ frame: localFrame, fps, config: { damping: 16, mass: 0.55, stiffness: 140 } });

  const bookTex = useCanvasTexture(
    600,
    720,
    (ctx, w, h) => {
      ctx.fillStyle = "#FFFDF9";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = QT_BLUE_COLORS.brand;
      ctx.fillRect(0, 0, w, 104);
      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 34px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("ADMISSION ENQUIRY BOOK", w / 2, 66);
      ctx.textAlign = "left";

      for (let i = 0; i < 10; i++) {
        const y = 138 + i * 54;
        ctx.fillStyle = "#1E293B";
        ctx.font = `700 22px "${FONT_LATIN}", sans-serif`;
        ctx.fillText(`${String(i + 1).padStart(2, "0")}. Parent Enquiry`, 38, y);

        ctx.fillStyle = "#CBD5E1";
        drawRoundedRect(ctx, 270, y - 16, 170, 18, 6);
        ctx.fill();

        ctx.fillStyle = QT_BLUE_COLORS.danger;
        ctx.font = `800 20px "${FONT_LATIN}", sans-serif`;
        ctx.fillText("NO CALL ✕", 460, y);
      }
    },
    [],
  );

  const badgeTex = useCanvasTexture(
    420,
    180,
    (ctx, w, h) => {
      ctx.fillStyle = QT_BLUE_COLORS.danger;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 44px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("10 आए • 0 फ़ोन?", w / 2, h / 2 + 2);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
    },
    [],
  );

  return (
    <group
      position={[0, -0.15, 0]}
      rotation={[0.35, -0.12 + Math.sin(localFrame * 0.03) * 0.03, 0]}
    >
      <RoundedBox3D width={6.4} height={0.22} depth={5.2} radius={0.1} color="#DCE7F7" position={[0, -1.05, 0]} />

      {/* Open Enquiry Book */}
      <RoundedBox3D width={2.9} height={0.26} depth={3.45} radius={0.08} bevelSize={0.012} color={QT_BLUE_COLORS.brandDeep} position={[0, -0.78, 0]}>
        <mesh position={[0, 0.148, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.72, 3.26]} />
          <meshBasicMaterial map={bookTex} />
        </mesh>
      </RoundedBox3D>

      {/* Floating "10 आए • 0 फ़ोन?" Alert */}
      <group
        position={[0.85, 0.95, 0.6]}
        rotation={[-0.25, 0.1, 0]}
        scale={interpolate(pop, [0, 1], [0.5, 1])}
      >
        <RoundedBox3D width={1.9} height={0.78} depth={0.14} radius={0.16} color={QT_BLUE_COLORS.danger}>
          <mesh position={[0, 0, 0.075]}>
            <planeGeometry args={[1.78, 0.68]} />
            <meshBasicMaterial map={badgeTex} />
          </mesh>
        </RoundedBox3D>
      </group>
    </group>
  );
};
