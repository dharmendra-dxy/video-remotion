import { ThreeCanvas } from "@remotion/three";
import React, { useMemo } from "react";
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
  StudioLights,
  TexturedCard3D,
  drawRoundedRect,
} from "../components3d/TrueTym3DPrimitives";
import { TRUETYM_COLORS } from "../theme";

const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const SHIFTS = ["Morning", "Day", "Evening"];
const CELL_W = 1.005;
const CELL_H = 0.96;
const ORIGIN_X = -2.41;
const ORIGIN_Y = 0.64;

type ChipSpec = {
  col: number;
  row: number;
  name: string;
  shirt: string;
};

const ROSTER_CHIPS: ChipSpec[] = [
  { col: 0, row: 0, name: "Aarav", shirt: "#19A16F" },
  { col: 0, row: 1, name: "Maya", shirt: "#1C4E39" },
  { col: 1, row: 0, name: "Rohan", shirt: "#22C58B" },
  { col: 1, row: 2, name: "Neha", shirt: "#19A16F" },
  { col: 2, row: 1, name: "Kabir", shirt: "#1C4E39" },
  { col: 2, row: 2, name: "Sana", shirt: "#22C58B" },
  { col: 3, row: 0, name: "Vikram", shirt: "#19A16F" },
  { col: 3, row: 1, name: "Priya", shirt: "#1C4E39" },
  { col: 4, row: 0, name: "Dev", shirt: "#22C58B" },
  { col: 4, row: 2, name: "Ananya", shirt: "#19A16F" },
  { col: 5, row: 1, name: "Zoya", shirt: "#1C4E39" },
  { col: 6, row: 0, name: "Ishaan", shirt: "#22C58B" },
];

const Scene4Shifts3DWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const gridEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  const swapProgress = interpolate(frame, [108, 154], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.25, 1),
  });

  const stampPop = spring({
    frame: frame - 152,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const phonePop = spring({
    frame: frame - 162,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const dustProgress = interpolate(frame, [190, 224], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Gentle 3D camera pan across the roster board
  const camX = interpolate(frame, [0, 236], [-0.55, 0.55]);
  const camY = interpolate(frame, [0, 150, 236], [0.95, 0.55, 0.85]);

  const cellW = CELL_W;
  const cellH = CELL_H;
  const originX = ORIGIN_X;
  const originY = ORIGIN_Y;

  // 3D arc tube connecting swapped cells (col 1, row 0) <-> (col 3, row 1)
  const arcGeometry = useMemo(() => {
    const p1 = new THREE.Vector3(ORIGIN_X + 1 * CELL_W, ORIGIN_Y - 0 * CELL_H, 0.25);
    const mid = new THREE.Vector3(
      ORIGIN_X + 2 * CELL_W,
      ORIGIN_Y - 0.15 * CELL_H,
      1.35,
    );
    const p2 = new THREE.Vector3(ORIGIN_X + 3 * CELL_W, ORIGIN_Y - 1 * CELL_H, 0.25);
    const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
    return new THREE.TubeGeometry(curve, 32, 0.03, 10, false);
  }, []);

  return (
    <>
      <color attach="background" args={["#FFFFFF"]} />
      <CameraRig position={[camX, camY, 8.85]} lookAt={[0, 0.05, 0]} fov={35} />
      <StudioLights />

      {/* Floor reflection plane */}
      <mesh position={[0, -2.25, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 18]} />
        <meshStandardMaterial color={TRUETYM_COLORS.mintBg} roughness={0.95} />
      </mesh>

      {/* Main 3D Weekly Roster Slab */}
      <group
        position={[0, 0.2, 0]}
        rotation={[-0.08, interpolate(frame, [0, 236], [0.06, -0.06]), 0]}
        scale={interpolate(gridEnter, [0, 1], [0.88, 1])}
      >
        <TexturedCard3D
          width={8.45}
          height={4.15}
          depth={0.2}
          radius={0.24}
          chassisColor={TRUETYM_COLORS.mintBorder}
          pixelWidth={1440}
          pixelHeight={720}
          deps={[]}
          draw={(ctx, w, h) => {
            ctx.fillStyle = "#FFFFFF";
            drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 36);
            ctx.fill();

            // Header bar
            ctx.fillStyle = TRUETYM_COLORS.forest;
            drawRoundedRect(ctx, 40, 32, 235, 58, 29);
            ctx.fill();
            ctx.fillStyle = TRUETYM_COLORS.lime;
            ctx.font = "800 28px Manrope, sans-serif";
            ctx.fillText("⚡ Smart Shift", 68, 70);

            ctx.fillStyle = TRUETYM_COLORS.forest;
            ctx.font = "800 36px Manrope, sans-serif";
            ctx.fillText("Weekly Roster · Auto-Assigned", 300, 72);

            ctx.fillStyle = TRUETYM_COLORS.mintSurface;
            drawRoundedRect(ctx, w - 265, 34, 225, 54, 27);
            ctx.fill();
            ctx.fillStyle = TRUETYM_COLORS.emerald;
            ctx.font = "800 26px Manrope, sans-serif";
            ctx.fillText("100% Coverage", w - 242, 70);

            // Column days
            DAYS.forEach((day, dIdx) => {
              const cx = 225 + dIdx * 172 + 86;
              ctx.fillStyle =
                dIdx >= 5 ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.forest;
              ctx.font = "800 28px Manrope, sans-serif";
              ctx.textAlign = "center";
              ctx.fillText(day, cx, 148);
            });
            ctx.textAlign = "left";

            // Shift rows + slot outlines
            SHIFTS.forEach((shift, rIdx) => {
              const ry = 175 + rIdx * 168;
              ctx.fillStyle = TRUETYM_COLORS.mutedInk;
              ctx.font = "700 28px Manrope, sans-serif";
              ctx.fillText(shift, 44, ry + 88);

              DAYS.forEach((_, cIdx) => {
                const rx = 225 + cIdx * 172 + 8;
                ctx.fillStyle = TRUETYM_COLORS.mintBg;
                ctx.strokeStyle = TRUETYM_COLORS.mintBorder;
                ctx.lineWidth = 3;
                ctx.setLineDash([10, 8]);
                drawRoundedRect(ctx, rx, ry, 156, 148, 20);
                ctx.fill();
                ctx.stroke();
                ctx.setLineDash([]);
              });
            });
          }}
        />

        {/* Raining 3D Roster Chips snapping into grid slots */}
        {ROSTER_CHIPS.map((chip, idx) => {
          const dropStart = 12 + chip.col * 10 + chip.row * 3;
          const dropSpring = spring({
            frame: frame - dropStart,
            fps,
            config: { damping: 14, stiffness: 165 },
          });

          const baseX = originX + chip.col * cellW;
          const baseY = originY - chip.row * cellH;
          const rainY = interpolate(dropSpring, [0, 1], [3.2, 0]);
          const rainZ = interpolate(dropSpring, [0, 1], [1.4, 0.16]);

          // Arc swap for Rohan (idx 2) and Priya (idx 7) in 3D space
          let swapX = 0;
          let swapY = 0;
          let swapZ = 0;
          if (idx === 2) {
            swapX = interpolate(swapProgress, [0, 1], [0, 2 * cellW]);
            swapY = interpolate(swapProgress, [0, 1], [0, -1 * cellH]);
            swapZ = Math.sin(swapProgress * Math.PI) * 1.1;
          } else if (idx === 7) {
            swapX = interpolate(swapProgress, [0, 1], [0, -2 * cellW]);
            swapY = interpolate(swapProgress, [0, 1], [0, 1 * cellH]);
            swapZ = Math.sin(swapProgress * Math.PI) * 0.65;
          }

          const isSwapChip = idx === 2 || idx === 7;
          const activeSwap = isSwapChip && swapProgress > 0.05 && swapProgress < 0.98;
          const showBadge = isSwapChip && stampPop > 0.3;

          return (
            <TexturedCard3D
              key={chip.name}
              width={0.9}
              height={0.76}
              depth={0.14}
              radius={0.12}
              chassisColor={activeSwap ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder}
              position={[baseX + swapX, baseY + rainY + swapY, rainZ + swapZ]}
              scale={interpolate(dropSpring, [0, 1], [0.55, 1]) * (1 + swapZ * 0.08)}
              opacity={interpolate(dropSpring, [0, 0.2], [0, 1], {
                extrapolateRight: "clamp",
              })}
              pixelWidth={240}
              pixelHeight={200}
              deps={[activeSwap, showBadge]}
              draw={(ctx, w, h) => {
                ctx.fillStyle = activeSwap ? "#ECFDF5" : "#FFFFFF";
                drawRoundedRect(ctx, 6, 6, w - 12, h - 12, 24);
                ctx.fill();

                // Avatar head/shoulders circle
                ctx.fillStyle = TRUETYM_COLORS.mintSurface;
                ctx.beginPath();
                ctx.arc(w / 2, 74, 42, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = chip.shirt;
                ctx.beginPath();
                ctx.arc(w / 2, 92, 26, Math.PI, 0);
                ctx.fill();

                ctx.fillStyle = "#F5C6A5";
                ctx.beginPath();
                ctx.arc(w / 2, 66, 17, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = TRUETYM_COLORS.forest;
                ctx.font = "800 32px Manrope, sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(chip.name, w / 2, 162);

                if (showBadge) {
                  ctx.fillStyle = TRUETYM_COLORS.emerald;
                  ctx.beginPath();
                  ctx.arc(w - 42, 42, 18, 0, Math.PI * 2);
                  ctx.fill();
                  ctx.strokeStyle = "#FFFFFF";
                  ctx.lineWidth = 5;
                  ctx.beginPath();
                  ctx.moveTo(w - 50, 42);
                  ctx.lineTo(w - 44, 48);
                  ctx.lineTo(w - 33, 35);
                  ctx.stroke();
                }
              }}
            />
          );
        })}

        {/* 3D Glowing Swap Arc Tube */}
        {swapProgress > 0.05 && (
          <mesh geometry={arcGeometry}>
            <meshStandardMaterial
              color={TRUETYM_COLORS.emerald}
              emissive={TRUETYM_COLORS.lime}
              emissiveIntensity={0.35}
              transparent
              opacity={interpolate(swapProgress, [0, 0.2, 0.9, 1], [0, 0.9, 0.9, 0.35])}
            />
          </mesh>
        )}

        {/* 3D Checkmark Seal Stamping Between Swapped Cells */}
        {frame >= 150 && (
          <group
            position={[originX + 2 * cellW, originY - 0.5 * cellH, 0.52]}
            scale={interpolate(stampPop, [0, 1], [2.1, 1])}
          >
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.38, 0.38, 0.14, 28]} />
              <meshStandardMaterial color={TRUETYM_COLORS.lime} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.32, 0.32, 0.16, 28]} />
              <meshStandardMaterial color={TRUETYM_COLORS.forest} />
            </mesh>
            <mesh position={[-0.06, -0.03, 0.09]} rotation={[0, 0, -Math.PI / 4]}>
              <boxGeometry args={[0.07, 0.18, 0.04]} />
              <meshStandardMaterial color={TRUETYM_COLORS.lime} />
            </mesh>
            <mesh position={[0.06, 0.02, 0.09]} rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[0.07, 0.3, 0.04]} />
              <meshStandardMaterial color={TRUETYM_COLORS.lime} />
            </mesh>
          </group>
        )}

        {/* Phone-call icon dissolving into 3D dust particles */}
        {frame >= 162 && (
          <group position={[3.65, 1.85, 0.75]}>
            {dustProgress < 0.98 && (
              <TexturedCard3D
                width={0.92}
                height={0.92}
                depth={0.14}
                radius={0.22}
                chassisColor={TRUETYM_COLORS.forest}
                scale={
                  interpolate(phonePop, [0, 1], [0.35, 1]) * (1 - dustProgress * 0.4)
                }
                opacity={
                  interpolate(phonePop, [0, 0.3], [0, 1], {
                    extrapolateRight: "clamp",
                  }) *
                  (1 - dustProgress)
                }
                pixelWidth={240}
                pixelHeight={240}
                deps={[]}
                draw={(ctx, w, h) => {
                  ctx.fillStyle = "#FFFFFF";
                  drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 36);
                  ctx.fill();
                  ctx.strokeStyle = TRUETYM_COLORS.forest;
                  ctx.lineWidth = 14;
                  ctx.lineCap = "round";
                  ctx.beginPath();
                  ctx.arc(w / 2, h / 2, 46, Math.PI * 0.2, Math.PI * 1.15);
                  ctx.stroke();

                  ctx.strokeStyle = TRUETYM_COLORS.redAlert;
                  ctx.lineWidth = 16;
                  ctx.beginPath();
                  ctx.moveTo(52, 52);
                  ctx.lineTo(w - 52, h - 52);
                  ctx.stroke();
                }}
              />
            )}

            {dustProgress > 0 &&
              Array.from({ length: 12 }, (_, p) => {
                const angle = (p / 12) * Math.PI * 2;
                const dist = dustProgress * (0.65 + (p % 3) * 0.32);
                return (
                  <mesh
                    key={p}
                    position={[
                      Math.cos(angle) * dist,
                      Math.sin(angle) * dist + dustProgress * 0.25,
                      dustProgress * (p % 2 === 0 ? 0.45 : -0.3),
                    ]}
                    rotation={[frame * 0.1 + p, frame * 0.12, 0]}
                    scale={1 - dustProgress * 0.8}
                  >
                    <octahedronGeometry args={[0.09, 0]} />
                    <meshStandardMaterial
                      color={
                        p % 2 === 0
                          ? TRUETYM_COLORS.emerald
                          : TRUETYM_COLORS.forest
                      }
                      transparent
                      opacity={interpolate(dustProgress, [0, 0.2, 1], [0, 0.95, 0])}
                    />
                  </mesh>
                );
              })}
          </group>
        )}
      </group>
    </>
  );
};

const Scene4Shifts3DInner: React.FC = () => {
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
        <Scene4Shifts3DWorld />
      </ThreeCanvas>

      <SceneCaptionPill name="Scene 4 3D caption">
        Smart Shift · Roster in minutes · Shift swap + approval
      </SceneCaptionPill>
    </div>
  );
};

export const Scene4Shifts3D = Interactive.create({
  Component: Scene4Shifts3DInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
