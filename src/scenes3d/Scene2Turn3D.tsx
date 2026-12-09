import { ThreeCanvas } from "@remotion/three";
import React from "react";
import {
  Easing,
  Img,
  Interactive,
  interpolate,
  spring,
  staticFile,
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
  useStaticTexture,
} from "../components3d/TrueTym3DPrimitives";
import { TRUETYM_COLORS } from "../theme";

const Scene2Turn3DWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const smallLogoTex = useStaticTexture("truetym-logo-small.png");
  const fullLogoTex = useStaticTexture("truetym-logo.png");

  // Phase 1 (0..34): 4 chaos blocks spiral inward in 3D space
  const collapseProgress = interpolate(frame, [0, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.55, 0, 0.2, 1),
  });

  // Phase 2 (24..64): Center 3D emblem pops, torus rings pulse, dashboard slab expands
  const markPop = spring({
    frame: frame - 22,
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  const expandProgress = spring({
    frame: frame - 42,
    fps,
    config: { damping: 17, stiffness: 120 },
  });

  const ringProgress = interpolate(frame, [28, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // 4 Bento cards pop forward in Z-space
  const card1 = spring({ frame: frame - 54, fps, config: { damping: 15, stiffness: 140 } });
  const card2 = spring({ frame: frame - 62, fps, config: { damping: 15, stiffness: 140 } });
  const card3 = spring({ frame: frame - 70, fps, config: { damping: 15, stiffness: 140 } });
  const card4 = spring({ frame: frame - 78, fps, config: { damping: 15, stiffness: 140 } });

  // Smooth isometric camera sweep as dashboard opens
  const camX = interpolate(expandProgress, [0, 1], [0, -1.15]);
  const camY = interpolate(expandProgress, [0, 1], [0.2, 1.05]);
  const camZ = interpolate(expandProgress, [0, 1], [7.8, 8.85]);

  const clutterItems = [
    { label: "Paper", start: [-3.8, 1.8, 1.2], color: "#64748B", rot: -0.35 },
    { label: "Chat 99+", start: [3.8, 1.6, 0.8], color: "#16A34A", rot: 0.32 },
    { label: "Board", start: [-3.4, -1.6, 0.9], color: "#475569", rot: -0.22 },
    { label: "Sheet ERR", start: [3.6, -1.5, 1.3], color: "#EF4444", rot: 0.38 },
  ];

  const bentoCards = [
    { title: "Geofenced Attendance", metric: "142 / 150", sub: "Punched in", prog: card1, accent: TRUETYM_COLORS.emerald, pos: [-0.45, 0.52] as const },
    { title: "Smart Shifts", metric: "7 Days", sub: "Roster filled", prog: card2, accent: TRUETYM_COLORS.forest, pos: [2.05, 0.52] as const },
    { title: "Leave Inbox", metric: "3 Approved", sub: "Zero pending", prog: card3, accent: TRUETYM_COLORS.emerald, pos: [-0.45, -1.1] as const },
    { title: "Auto Payroll", metric: "₹ 14.8L", sub: "Ready to run", prog: card4, accent: TRUETYM_COLORS.lime, pos: [2.05, -1.1] as const },
  ];

  const emblemScale =
    interpolate(markPop, [0, 1], [0.2, 1.1]) *
    interpolate(expandProgress, [0, 0.75], [1, 0.01], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

  return (
    <>
      <color attach="background" args={["#FFFFFF"]} />
      <CameraRig position={[camX, camY, camZ]} lookAt={[0, 0.1, 0]} fov={36} />
      <StudioLights />

      {/* Soft mint ground halo plane */}
      <mesh position={[0, -2.5, -2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[12, 48]} />
        <meshStandardMaterial color={TRUETYM_COLORS.mintBg} roughness={0.95} />
      </mesh>

      {/* Collapsing 3D Clutter Cards (0..34f) */}
      {collapseProgress < 0.98 &&
        clutterItems.map((item, idx) => {
          const px = interpolate(collapseProgress, [0, 1], [item.start[0], 0]);
          const py = interpolate(collapseProgress, [0, 1], [item.start[1], 0]);
          const pz = interpolate(collapseProgress, [0, 1], [item.start[2], 0]);
          const sc = interpolate(collapseProgress, [0, 0.85, 1], [1.05, 0.5, 0.01]);
          return (
            <TexturedCard3D
              key={idx}
              width={1.65}
              height={1.0}
              depth={0.14}
              chassisColor={item.color}
              position={[px, py, pz]}
              rotation={[
                (1 - collapseProgress) * 0.3,
                (1 - collapseProgress) * (idx % 2 === 0 ? 0.45 : -0.45),
                item.rot * (1 - collapseProgress),
              ]}
              scale={sc}
              pixelWidth={420}
              pixelHeight={256}
              deps={[]}
              draw={(ctx, w, h) => {
                ctx.fillStyle = "#FFFFFF";
                drawRoundedRect(ctx, 10, 10, w - 20, h - 20, 26);
                ctx.fill();
                ctx.fillStyle = item.color;
                ctx.font = "800 54px Manrope, sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(item.label, w / 2, h / 2 + 18);
              }}
            />
          );
        })}

      {/* Expanding 3D Emerald Pulse Torus */}
      {ringProgress > 0 && ringProgress < 0.99 && (
        <mesh
          position={[0, 0, 0.1]}
          scale={interpolate(ringProgress, [0, 1], [0.4, 5.4])}
        >
          <torusGeometry args={[1, 0.045, 16, 64]} />
          <meshStandardMaterial
            color={TRUETYM_COLORS.emerald}
            emissive={TRUETYM_COLORS.lime}
            emissiveIntensity={0.4}
            transparent
            opacity={interpolate(ringProgress, [0, 0.25, 1], [0, 0.85, 0])}
          />
        </mesh>
      )}

      {/* Center 3D TrueTym Emblem Cube */}
      {expandProgress < 0.72 && (
        <group
          scale={emblemScale}
          rotation={[
            interpolate(frame, [22, 60], [0.2, 0]),
            interpolate(frame, [22, 60], [-0.8, 0]),
            0,
          ]}
        >
          <RoundedBox3D
            width={1.65}
            height={1.65}
            depth={0.45}
            radius={0.34}
            color={TRUETYM_COLORS.forest}
          >
            {smallLogoTex && (
              <mesh position={[0, 0, 0.232]}>
                <planeGeometry args={[0.98, 0.98]} />
                <meshBasicMaterial map={smallLogoTex} transparent />
              </mesh>
            )}
          </RoundedBox3D>
        </group>
      )}

      {/* Expanded 3D Workforce Command Center Slab */}
      {expandProgress > 0.02 && (
        <group
          position={[0, 0.25, 0]}
          scale={interpolate(expandProgress, [0, 1], [0.15, 1])}
          rotation={[
            interpolate(expandProgress, [0, 1], [0.25, -0.05]),
            interpolate(expandProgress, [0, 1], [-0.35, 0.14]),
            0,
          ]}
        >
          {/* Main Mint Base Chassis */}
          <RoundedBox3D
            width={7.4}
            height={4.1}
            depth={0.22}
            radius={0.28}
            color={TRUETYM_COLORS.mintBg}
          />

          {/* Raised Deep-Forest Left Sidebar */}
          <RoundedBox3D
            width={1.75}
            height={3.92}
            depth={0.28}
            radius={0.22}
            color={TRUETYM_COLORS.forest}
            position={[-2.74, 0, 0.08]}
          >
            {fullLogoTex && (
              <mesh position={[0, 1.48, 0.148]}>
                <planeGeometry args={[1.3, 0.28]} />
                <meshBasicMaterial map={fullLogoTex} transparent />
              </mesh>
            )}
            {["Attendance", "Shifts & Rosters", "Leave & Holidays", "Payroll", "Insights"].map(
              (nav, idx) => (
                <TexturedCard3D
                  key={nav}
                  width={1.45}
                  height={0.42}
                  depth={0.07}
                  radius={0.12}
                  chassisColor={idx === 0 ? TRUETYM_COLORS.lime : "#235D44"}
                  position={[0, 0.85 - idx * 0.56, 0.16]}
                  pixelWidth={380}
                  pixelHeight={110}
                  deps={[]}
                  draw={(ctx, w, h) => {
                    ctx.fillStyle = idx === 0 ? "#245F45" : "#1F553E";
                    drawRoundedRect(ctx, 4, 4, w - 8, h - 8, 22);
                    ctx.fill();
                    ctx.fillStyle = idx === 0 ? TRUETYM_COLORS.lime : "#FFFFFF";
                    ctx.beginPath();
                    ctx.arc(36, h / 2, 11, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.font = "700 32px Manrope, sans-serif";
                    ctx.fillText(nav, 64, h / 2 + 11);
                  }}
                />
              ),
            )}
          </RoundedBox3D>

          {/* Header Bar */}
          <TexturedCard3D
            width={5.1}
            height={0.58}
            depth={0.1}
            radius={0.14}
            chassisColor={TRUETYM_COLORS.mintBorder}
            position={[0.8, 1.62, 0.12]}
            pixelWidth={1100}
            pixelHeight={130}
            deps={[]}
            draw={(ctx, w, h) => {
              ctx.fillStyle = TRUETYM_COLORS.mintBg;
              ctx.fillRect(0, 0, w, h);
              ctx.fillStyle = TRUETYM_COLORS.forest;
              ctx.font = "800 44px Manrope, sans-serif";
              ctx.fillText("Workforce Command Center", 22, 58);
              ctx.fillStyle = TRUETYM_COLORS.mutedInk;
              ctx.font = "600 28px Manrope, sans-serif";
              ctx.fillText("All teams · Live synced", 22, 102);

              ctx.fillStyle = TRUETYM_COLORS.emerald;
              drawRoundedRect(ctx, w - 300, 26, 276, 72, 36);
              ctx.fill();
              ctx.fillStyle = "#FFFFFF";
              ctx.font = "800 30px Manrope, sans-serif";
              ctx.textAlign = "center";
              ctx.fillText("● 100% Synced", w - 162, 72);
            }}
          />

          {/* 4 Extruded Bento KPI Cards popping forward in Z-depth */}
          {bentoCards.map((c) => {
            const zLift = interpolate(c.prog, [0, 1], [-0.15, 0.24]);
            const sc = interpolate(c.prog, [0, 1], [0.65, 1]);
            return (
              <TexturedCard3D
                key={c.title}
                width={2.38}
                height={1.52}
                depth={0.18}
                radius={0.18}
                chassisColor={TRUETYM_COLORS.mintBorder}
                position={[c.pos[0], c.pos[1], zLift]}
                scale={sc}
                opacity={interpolate(c.prog, [0, 0.35], [0, 1], {
                  extrapolateRight: "clamp",
                })}
                pixelWidth={560}
                pixelHeight={360}
                deps={[]}
                draw={(ctx, w, h) => {
                  ctx.fillStyle = "#FFFFFF";
                  drawRoundedRect(ctx, 6, 6, w - 12, h - 12, 28);
                  ctx.fill();

                  ctx.fillStyle = TRUETYM_COLORS.mutedInk;
                  ctx.font = "700 32px Manrope, sans-serif";
                  ctx.fillText(c.title, 34, 62);

                  ctx.fillStyle = c.accent;
                  ctx.beginPath();
                  ctx.arc(w - 48, 52, 16, 0, Math.PI * 2);
                  ctx.fill();

                  ctx.fillStyle = TRUETYM_COLORS.forest;
                  ctx.font = "800 72px Manrope, sans-serif";
                  ctx.fillText(c.metric, 34, 194);

                  ctx.fillStyle = TRUETYM_COLORS.mintSurface;
                  drawRoundedRect(ctx, 34, 266, w - 68, 22, 11);
                  ctx.fill();

                  ctx.fillStyle =
                    c.accent === TRUETYM_COLORS.lime
                      ? TRUETYM_COLORS.emerald
                      : c.accent;
                  drawRoundedRect(ctx, 34, 266, (w - 68) * 0.76, 22, 11);
                  ctx.fill();

                  ctx.fillStyle = TRUETYM_COLORS.mutedInk;
                  ctx.font = "600 24px Manrope, sans-serif";
                  ctx.fillText(c.sub, 34, 326);
                }}
              />
            );
          })}
        </group>
      )}
    </>
  );
};

const Scene2Turn3DInner: React.FC = () => {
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
        <Scene2Turn3DWorld />
      </ThreeCanvas>

      <SceneCaptionPill name="Scene 2 3D caption">
        <span style={{ display: "inline-flex", alignItems: "center", gap: 16 }}>
          <Img
            src={staticFile("truetym-logo-small.png")}
            style={{ width: 38, height: 38, objectFit: "contain" }}
          />
          <span>One platform. Every hour.</span>
        </span>
      </SceneCaptionPill>
    </div>
  );
};

export const Scene2Turn3D = Interactive.create({
  Component: Scene2Turn3DInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
