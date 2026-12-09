import { ThreeCanvas } from "@remotion/three";
import React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import * as THREE from "three";
import "../font";
import { SceneCaptionPill } from "../components/SceneCaptionPill";
import {
  CameraRig,
  RoundedBox3D,
  StudioLights,
  TexturedCard3D,
  drawRoundedRect,
} from "../components3d/TrueTym3DPrimitives";
import { TRUETYM_COLORS } from "../theme";

const Scene7Insight3DWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tile1 = spring({ frame: frame - 8, fps, config: { damping: 16, stiffness: 130 } });
  const tile2 = spring({ frame: frame - 22, fps, config: { damping: 16, stiffness: 130 } });
  const tile3 = spring({ frame: frame - 36, fps, config: { damping: 16, stiffness: 130 } });

  const lineDraw = interpolate(frame, [24, 118], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const labourCostVal = interpolate(frame, [20, 120], [0, 14.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const donutPct = interpolate(frame, [34, 130], [0, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const presentCount = Math.round(
    interpolate(frame, [44, 140], [0, 142], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }),
  );

  const pulseScale = 1 + Math.sin(frame * 0.25) * 0.22;

  // Smooth gallery arc camera sweep
  const camX = interpolate(frame, [0, 192], [-0.95, 0.75], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const camY = interpolate(frame, [0, 192], [0.85, 0.5]);

  const barHeights = [0.28, 0.42, 0.56, 0.72, 0.94, 1.15];

  return (
    <>
      <color attach="background" args={[TRUETYM_COLORS.mintBg]} />
      <CameraRig position={[camX, camY, 8.9]} lookAt={[0, 0.2, 0]} fov={36} />
      <StudioLights />

      <mesh position={[0, -2.15, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 18]} />
        <meshStandardMaterial color="#E7F7EE" roughness={0.95} />
      </mesh>

      {/* TILE 1: Labour Cost 3D Pedestal + Extruded Rising Bars */}
      <group
        position={[-2.85, 0.28 + (1 - tile1) * -0.5, 0.25]}
        rotation={[0, 0.14, 0]}
        scale={interpolate(tile1, [0, 1], [0.85, 1])}
      >
        <TexturedCard3D
          width={2.5}
          height={3.25}
          depth={0.22}
          radius={0.22}
          chassisColor={TRUETYM_COLORS.mintBorder}
          opacity={interpolate(tile1, [0, 0.3], [0, 1], { extrapolateRight: "clamp" })}
          pixelWidth={560}
          pixelHeight={720}
          deps={[labourCostVal.toFixed(1)]}
          draw={(ctx, w, h) => {
            ctx.fillStyle = "#FFFFFF";
            drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 36);
            ctx.fill();

            ctx.fillStyle = TRUETYM_COLORS.mutedInk;
            ctx.font = "800 30px Manrope, sans-serif";
            ctx.fillText("LABOUR COST", 40, 72);

            ctx.fillStyle = TRUETYM_COLORS.forest;
            ctx.font = "800 92px Manrope, sans-serif";
            ctx.fillText(`₹${labourCostVal.toFixed(1)}L`, 38, 174);

            ctx.fillStyle = "#DCFCE7";
            drawRoundedRect(ctx, 40, 206, 290, 52, 26);
            ctx.fill();
            ctx.fillStyle = TRUETYM_COLORS.forest;
            ctx.font = "800 24px Manrope, sans-serif";
            ctx.fillText("↗ +12.4% efficiency", 62, 240);

            // Subtle chart guide lines
            ctx.strokeStyle = "#E2F2E9";
            ctx.lineWidth = 3;
            [420, 510, 600].forEach((gy) => {
              ctx.beginPath();
              ctx.moveTo(40, gy);
              ctx.lineTo(w - 40, gy);
              ctx.stroke();
            });
          }}
        />
        {/* 3D Rising Efficiency Bars extruded in Z */}
        {barHeights.map((bh, idx) => {
          const barProg = interpolate(
            lineDraw,
            [idx * 0.1, idx * 0.1 + 0.45],
            [0.05, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const h = bh * barProg;
          const isLast = idx === barHeights.length - 1;
          return (
            <RoundedBox3D
              key={idx}
              width={0.24}
              height={Math.max(0.08, h)}
              depth={0.18}
              radius={0.06}
              color={isLast ? TRUETYM_COLORS.lime : TRUETYM_COLORS.emerald}
              position={[-0.78 + idx * 0.31, -1.05 + h / 2, 0.2]}
            />
          );
        })}
      </group>

      {/* TILE 2: Overtime Share 3D Pedestal + Real 3D Torus Ring Donut */}
      <group
        position={[0, 0.28 + (1 - tile2) * -0.5, 0]}
        scale={interpolate(tile2, [0, 1], [0.85, 1])}
      >
        <TexturedCard3D
          width={2.5}
          height={3.25}
          depth={0.22}
          radius={0.22}
          chassisColor={TRUETYM_COLORS.mintBorder}
          opacity={interpolate(tile2, [0, 0.3], [0, 1], { extrapolateRight: "clamp" })}
          pixelWidth={560}
          pixelHeight={720}
          deps={[Math.round(donutPct)]}
          draw={(ctx, w, h) => {
            ctx.fillStyle = "#FFFFFF";
            drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 36);
            ctx.fill();

            ctx.fillStyle = TRUETYM_COLORS.mutedInk;
            ctx.font = "800 30px Manrope, sans-serif";
            ctx.fillText("OVERTIME SHARE", 40, 72);

            ctx.fillStyle = TRUETYM_COLORS.forest;
            ctx.font = "800 38px Manrope, sans-serif";
            ctx.fillText("Under Weekly Cap", 40, 124);

            // Center Donut Readout
            ctx.textAlign = "center";
            ctx.fillStyle = TRUETYM_COLORS.forest;
            ctx.font = "800 76px Manrope, sans-serif";
            ctx.fillText(`${Math.round(donutPct)}%`, w / 2, 410);
            ctx.fillStyle = TRUETYM_COLORS.mutedInk;
            ctx.font = "700 24px Manrope, sans-serif";
            ctx.fillText("42 hrs total", w / 2, 448);
            ctx.textAlign = "left";

            // Footer pill
            ctx.fillStyle = TRUETYM_COLORS.mintBg;
            drawRoundedRect(ctx, 40, h - 108, w - 80, 68, 20);
            ctx.fill();
            ctx.fillStyle = TRUETYM_COLORS.forest;
            ctx.font = "700 26px Manrope, sans-serif";
            ctx.fillText("Regular 82%", 66, h - 65);
            ctx.fillStyle = TRUETYM_COLORS.emerald;
            ctx.textAlign = "right";
            ctx.fillText("OT 18%", w - 66, h - 65);
          }}
        />
        {/* 3D Extruded Donut Torus around the 18% readout */}
        <group position={[0, -0.18, 0.2]} rotation={[0.1, 0, Math.PI / 2]}>
          <mesh>
            <torusGeometry args={[0.72, 0.13, 18, 48]} />
            <meshStandardMaterial color={TRUETYM_COLORS.mintSurface} />
          </mesh>
          <mesh position={[0, 0, 0.02]} rotation={[0, 0, -Math.PI * 0.1]}>
            <torusGeometry
              args={[0.72, 0.145, 18, 48, (donutPct / 100) * Math.PI * 2]}
            />
            <meshStandardMaterial
              color={TRUETYM_COLORS.emerald}
              emissive={TRUETYM_COLORS.emerald}
              emissiveIntensity={0.2}
            />
          </mesh>
        </group>
      </group>

      {/* TILE 3: Present Today Deep Forest Hero Pedestal + 3D Pulse Beacon + 3D Bar */}
      <group
        position={[2.85, 0.28 + (1 - tile3) * -0.5, 0.25]}
        rotation={[0, -0.14, 0]}
        scale={interpolate(tile3, [0, 1], [0.85, 1])}
      >
        <TexturedCard3D
          width={2.5}
          height={3.25}
          depth={0.24}
          radius={0.22}
          chassisColor={TRUETYM_COLORS.lime}
          opacity={interpolate(tile3, [0, 0.3], [0, 1], { extrapolateRight: "clamp" })}
          pixelWidth={560}
          pixelHeight={720}
          deps={[presentCount]}
          draw={(ctx, w, h) => {
            ctx.fillStyle = TRUETYM_COLORS.forest;
            drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 36);
            ctx.fill();

            ctx.fillStyle = TRUETYM_COLORS.lime;
            ctx.font = "800 30px Manrope, sans-serif";
            ctx.fillText("PRESENT TODAY", 84, 74);

            ctx.fillStyle = "#FFFFFF";
            ctx.font = "800 118px Manrope, sans-serif";
            ctx.fillText(String(presentCount), 40, 325);
            const numW = ctx.measureText(String(presentCount)).width;

            ctx.fillStyle = "rgba(255,255,255,0.55)";
            ctx.font = "700 58px Manrope, sans-serif";
            ctx.fillText("/150", 44 + numW, 322);

            ctx.fillStyle = "rgba(255,255,255,0.84)";
            ctx.font = "700 28px Manrope, sans-serif";
            ctx.fillText("94.6% Active on-site & shift", 40, 385);

            // Progress bar track
            ctx.fillStyle = "rgba(255,255,255,0.14)";
            drawRoundedRect(ctx, 40, 560, w - 80, 34, 17);
            ctx.fill();

            ctx.fillStyle = "rgba(255,255,255,0.78)";
            ctx.font = "700 24px Manrope, sans-serif";
            ctx.fillText("5 On Leave", 40, 636);
            ctx.textAlign = "right";
            ctx.fillText("3 Off Shift", w - 40, 636);
          }}
        />
        {/* Live 3D Glowing Pulse Sphere */}
        <mesh position={[-0.95, 1.32, 0.18]} scale={pulseScale}>
          <sphereGeometry args={[0.09, 18, 18]} />
          <meshStandardMaterial
            color={TRUETYM_COLORS.lime}
            emissive={TRUETYM_COLORS.lime}
            emissiveIntensity={0.85}
          />
        </mesh>

        {/* Extruded 3D Lime Progress Fill Bar */}
        {presentCount > 0 && (
          <RoundedBox3D
            width={Math.max(0.12, (presentCount / 150) * 2.02)}
            height={0.14}
            depth={0.12}
            radius={0.06}
            color={TRUETYM_COLORS.lime}
            emissive={TRUETYM_COLORS.lime}
            emissiveIntensity={0.25}
            position={[
              -1.01 + ((presentCount / 150) * 2.02) / 2,
              -0.96,
              0.16,
            ]}
          />
        )}
      </group>
    </>
  );
};

const Scene7Insight3DInner: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <Scene7Insight3DWorld />
      </ThreeCanvas>

      <SceneCaptionPill name="Scene 7 3D caption">
        Live workforce analytics
      </SceneCaptionPill>
    </div>
  );
};

export const Scene7Insight3D = Interactive.create({
  Component: Scene7Insight3DInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
