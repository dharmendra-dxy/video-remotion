import React from "react";
import { Easing, interpolate, spring, useVideoConfig } from "remotion";
import {
  RoundedBox3D,
  drawRoundedRect,
  useCanvasTexture,
} from "../../components3d/TrueTym3DPrimitives";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_BLUE_COLORS } from "../theme";

/**
 * Beat 1 (0:00 - 0:04): 3D Desk Calendar ("10" page tearing off & fluttering)
 * with a thick kaccha Fees Register + loose slips stacked behind it on a pale blue-white desk.
 */
export const CalendarFees3D: React.FC<{
  readonly localFrame: number; // 0..120
}> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  // Calendar page 09 tears off and flutters away between frame 14..78
  const tearProgress = interpolate(localFrame, [14, 78], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  // Subtle idle tilt
  const groupYaw = -0.22 + Math.sin(localFrame * 0.035) * 0.035;

  // Front static calendar page ("10")
  const cal10Tex = useCanvasTexture(
    512,
    540,
    (ctx, w, h) => {
      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.fillRect(0, 0, w, h);

      // Top blue calendar header
      ctx.fillStyle = QT_BLUE_COLORS.brand;
      ctx.fillRect(0, 0, w, 128);

      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 38px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("तारीख़ • MONTH", w / 2, 82);

      // Huge "10"
      ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
      ctx.font = `800 230px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("10", w / 2, 355);

      // Red urgency strip at bottom
      ctx.fillStyle = "#FEE2E2";
      drawRoundedRect(ctx, 48, 412, w - 96, 76, 20);
      ctx.fill();

      ctx.fillStyle = QT_BLUE_COLORS.danger;
      ctx.font = `800 32px "${FONT_DEVANAGARI}", sans-serif`;
      ctx.fillText("फीस ड्यू डेट!", w / 2, 462);
      ctx.textAlign = "left";
    },
    [],
  );

  // Tearing top page ("09")
  const cal09Tex = useCanvasTexture(
    512,
    540,
    (ctx, w, h) => {
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "#64748B";
      ctx.fillRect(0, 0, w, 128);

      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 38px "${FONT_LATIN}", sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("YESTERDAY", w / 2, 82);

      ctx.fillStyle = "#475569";
      ctx.font = `800 220px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("09", w / 2, 355);
      ctx.textAlign = "left";
    },
    [],
  );

  // Fees Register cover texture behind calendar
  const registerTex = useCanvasTexture(
    540,
    700,
    (ctx, w, h) => {
      ctx.fillStyle = "#CBD5E1";
      ctx.fillRect(0, 0, w, h);

      // Inner cover border
      ctx.fillStyle = "#FFFFFF";
      drawRoundedRect(ctx, 46, 54, w - 92, 220, 24);
      ctx.fill();
      ctx.strokeStyle = "#94A3B8";
      ctx.lineWidth = 4;
      drawRoundedRect(ctx, 46, 54, w - 92, 220, 24);
      ctx.stroke();

      ctx.fillStyle = QT_BLUE_COLORS.ink;
      ctx.textAlign = "center";
      ctx.font = `800 44px "${FONT_DEVANAGARI}", sans-serif`;
      ctx.fillText("फीस रजिस्टर", w / 2, 138);

      ctx.fillStyle = QT_BLUE_COLORS.danger;
      ctx.font = `800 56px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("₹ ???,???", w / 2, 224);

      // Messy ledger lines below
      ctx.textAlign = "left";
      for (let i = 0; i < 6; i++) {
        const y = 330 + i * 52;
        ctx.fillStyle = i % 2 === 0 ? "#94A3B8" : "#CBD5E1";
        drawRoundedRect(ctx, 52, y, w - 104, 22, 8);
        ctx.fill();
      }
    },
    [],
  );

  // Floating "₹ ???" badge texture
  const questionTex = useCanvasTexture(
    280,
    180,
    (ctx, w, h) => {
      ctx.fillStyle = QT_BLUE_COLORS.danger;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 72px "${FONT_LATIN}", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("₹ ???", w / 2, h / 2 + 4);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
    },
    [],
  );

  // Tearing page trajectory: peels forward, lifts up and drifts right
  const pageX = interpolate(tearProgress, [0, 1], [0, 2.2]);
  const pageY = interpolate(tearProgress, [0, 0.35, 1], [0.22, 1.05, 1.45]);
  const pageZ = interpolate(tearProgress, [0, 0.4, 1], [0.88, 1.5, 2.0]);
  const pageRotX = interpolate(tearProgress, [0, 1], [-0.14, -1.15]);
  const pageRotZ = interpolate(tearProgress, [0, 1], [0, -0.55]);
  const pageOpacity = interpolate(tearProgress, [0.65, 1], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Question badge bounce
  const qBounce = spring({
    frame: Math.max(0, localFrame - 4),
    fps,
    config: { damping: 14, mass: 0.5, stiffness: 160 },
  });
  const qY = 1.18 + Math.sin(localFrame * 0.09) * 0.06;

  return (
    <group position={[0, -0.15, 0]} rotation={[0.08, groupYaw, 0]}>
      {/* Clean White-Blue Desk Slab */}
      <RoundedBox3D
        width={6.8}
        height={0.22}
        depth={5.6}
        radius={0.1}
        bevelSize={0.015}
        color="#DCE7F7"
        roughness={0.65}
        metalness={0.05}
        position={[0, -1.05, -0.1]}
      />

      {/* Thick Fees Register lying clearly visible beside & behind the calendar */}
      <group position={[1.05, -0.68, -0.45]} rotation={[0, 0.16, 0]}>
        {/* Paper pages stack */}
        <RoundedBox3D
          width={2.35}
          height={0.34}
          depth={3.0}
          radius={0.05}
          bevelSize={0.01}
          color={QT_BLUE_COLORS.paperBeige}
          roughness={0.9}
        />
        {/* Hard blue-slate top cover */}
        <RoundedBox3D
          width={2.44}
          height={0.05}
          depth={3.08}
          radius={0.05}
          bevelSize={0.008}
          color="#334155"
          position={[0, 0.19, 0]}
        >
          <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.26, 2.9]} />
            <meshBasicMaterial map={registerTex} />
          </mesh>
        </RoundedBox3D>
        {/* Dark spine */}
        <RoundedBox3D
          width={0.24}
          height={0.41}
          depth={3.1}
          radius={0.04}
          color={QT_BLUE_COLORS.brandDeep}
          position={[-1.14, 0.02, 0]}
        />
      </group>

      {/* Secondary kaccha receipt book underneath */}
      <group position={[-1.35, -0.82, -0.65]} rotation={[0, -0.28, 0]}>
        <RoundedBox3D
          width={1.6}
          height={0.2}
          depth={2.1}
          radius={0.04}
          color="#E2E8F0"
        />
        <RoundedBox3D
          width={1.66}
          height={0.04}
          depth={2.16}
          radius={0.04}
          color={QT_BLUE_COLORS.brand}
          position={[0, 0.11, 0]}
        />
      </group>

      {/* Hero 3D Desk Calendar on left-center */}
      <group position={[-0.72, 0.12, 0.52]}>
        {/* A-frame royal blue stand */}
        <RoundedBox3D
          width={2.35}
          height={2.3}
          depth={0.18}
          radius={0.14}
          color={QT_BLUE_COLORS.brandDeep}
          rotation={[-0.14, 0, 0]}
          position={[0, 0, 0]}
        />
        <RoundedBox3D
          width={2.35}
          height={2.2}
          depth={0.16}
          radius={0.14}
          color={QT_BLUE_COLORS.brand}
          rotation={[0.28, 0, 0]}
          position={[0, -0.06, -0.45]}
        />

        {/* Spiral binding rings */}
        {[-0.7, -0.35, 0, 0.35, 0.7].map((rx, i) => (
          <RoundedBox3D
            key={i}
            width={0.09}
            height={0.22}
            depth={0.24}
            radius={0.03}
            color="#94A3B8"
            metalness={0.7}
            roughness={0.25}
            position={[rx, 1.12, 0.06]}
          />
        ))}

        {/* Static "10" page on front */}
        <group position={[0, 0.02, 0.12]} rotation={[-0.14, 0, 0]}>
          <RoundedBox3D
            width={2.12}
            height={2.15}
            depth={0.06}
            radius={0.1}
            color={QT_BLUE_COLORS.white}
          >
            <mesh position={[0, 0, 0.035]}>
              <planeGeometry args={[2.02, 2.05]} />
              <meshBasicMaterial map={cal10Tex} />
            </mesh>
          </RoundedBox3D>
        </group>

        {/* Tearing "09" sheet flying off */}
        {pageOpacity > 0.02 && (
          <group
            position={[pageX, pageY, pageZ]}
            rotation={[pageRotX, 0.12 * tearProgress, pageRotZ]}
          >
            <RoundedBox3D
              width={2.08}
              height={2.1}
              depth={0.025}
              radius={0.08}
              color="#F8FAFC"
              opacity={pageOpacity}
            >
              <mesh position={[0, 0, 0.016]}>
                <planeGeometry args={[1.98, 2.0]} />
                <meshBasicMaterial map={cal09Tex} transparent opacity={pageOpacity} />
              </mesh>
            </RoundedBox3D>
          </group>
        )}
      </group>

      {/* Floating Red "₹ ???" Badge above the Fees Register */}
      <group
        position={[1.18, qY, 0.05]}
        scale={interpolate(qBounce, [0, 1], [0.4, 1])}
      >
        <RoundedBox3D
          width={1.18}
          height={0.72}
          depth={0.16}
          radius={0.16}
          color={QT_BLUE_COLORS.danger}
          emissive={QT_BLUE_COLORS.danger}
          emissiveIntensity={0.22}
        >
          <mesh position={[0, 0, 0.086]}>
            <planeGeometry args={[1.08, 0.64]} />
            <meshBasicMaterial map={questionTex} />
          </mesh>
        </RoundedBox3D>
      </group>
    </group>
  );
};
