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
  Avatar3D,
  CameraRig,
  RoundedBox3D,
  StudioLights,
  TexturedCard3D,
  drawRoundedRect,
} from "../components3d/TrueTym3DPrimitives";
import { TRUETYM_COLORS } from "../theme";

type RequestSpec = {
  title: string;
  sub: string;
  tagColor: string;
  arriveFrame: number;
  approveFrame: number;
  calendarCells: number[];
};

const REQUESTS: RequestSpec[] = [
  {
    title: "Annual Leave · 2d",
    sub: "Aarav K. · Oct 10–11",
    tagColor: TRUETYM_COLORS.emerald,
    arriveFrame: 6,
    approveFrame: 36,
    calendarCells: [9, 10],
  },
  {
    title: "Sick Leave · 1d",
    sub: "Maya R. · Oct 15",
    tagColor: "#15803D",
    arriveFrame: 32,
    approveFrame: 68,
    calendarCells: [14],
  },
  {
    title: "Festival Holiday",
    sub: "Org Calendar · Oct 24",
    tagColor: TRUETYM_COLORS.forest,
    arriveFrame: 60,
    approveFrame: 98,
    calendarCells: [23],
  },
];

const Scene5Leave3DWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const layoutEnter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 130 },
  });

  const swipePulse1 = Math.sin(
    interpolate(frame, [32, 46], [0, Math.PI], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const swipePulse2 = Math.sin(
    interpolate(frame, [64, 78], [0, Math.PI], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const swipePulse3 = Math.sin(
    interpolate(frame, [94, 108], [0, Math.PI], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const swipeOffset = (swipePulse1 + swipePulse2 + swipePulse3) * 0.22;

  const approvedCount = frame >= 98 ? 3 : frame >= 68 ? 2 : frame >= 36 ? 1 : 0;

  // Subtle camera pan across the pipeline
  const camX = interpolate(frame, [0, 140], [-0.45, 0.35]);
  const camY = interpolate(frame, [0, 140], [1.35, 1.05]);

  return (
    <>
      <color attach="background" args={[TRUETYM_COLORS.mintBg]} />
      <CameraRig position={[camX, camY, 8.85]} lookAt={[0, 0.1, 0]} fov={36} />
      <StudioLights />

      {/* Floor */}
      <mesh position={[0, -2.1, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 18]} />
        <meshStandardMaterial color="#E7F7EE" roughness={0.95} />
      </mesh>

      {/* BACK: 3D Calendar Wall Slab */}
      <group
        position={[0, 1.05, -0.85]}
        rotation={[0.08, 0, 0]}
        scale={interpolate(layoutEnter, [0, 1], [0.92, 1])}
      >
        <TexturedCard3D
          width={8.2}
          height={3.05}
          depth={0.18}
          radius={0.22}
          chassisColor={TRUETYM_COLORS.mintBorder}
          pixelWidth={1400}
          pixelHeight={520}
          deps={[]}
          draw={(ctx, w, h) => {
            ctx.fillStyle = "#FFFFFF";
            drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 30);
            ctx.fill();

            ctx.fillStyle = TRUETYM_COLORS.forest;
            ctx.font = "800 34px Manrope, sans-serif";
            ctx.fillText("Team Leave & Holiday Calendar · October", 40, 58);

            // Legend
            const legs = [
              { label: "Annual Leave", color: TRUETYM_COLORS.emerald, x: w - 580 },
              { label: "Sick Leave", color: "#4ADE80", x: w - 360 },
              { label: "Holiday", color: TRUETYM_COLORS.forest, x: w - 180 },
            ];
            legs.forEach((leg) => {
              ctx.fillStyle = leg.color;
              drawRoundedRect(ctx, leg.x, 34, 22, 22, 6);
              ctx.fill();
              ctx.fillStyle = TRUETYM_COLORS.mutedInk;
              ctx.font = "700 22px Manrope, sans-serif";
              ctx.fillText(leg.label, leg.x + 32, 53);
            });

            // 7x4 grid outlines
            const cellW = 180;
            const cellH = 92;
            for (let i = 0; i < 28; i++) {
              const col = i % 7;
              const row = Math.floor(i / 7);
              const gx = 42 + col * (cellW + 10);
              const gy = 86 + row * (cellH + 10);
              ctx.fillStyle = TRUETYM_COLORS.mintBg;
              ctx.strokeStyle = TRUETYM_COLORS.mintBorder;
              ctx.lineWidth = 2.5;
              drawRoundedRect(ctx, gx, gy, cellW, cellH, 16);
              ctx.fill();
              ctx.stroke();

              ctx.fillStyle = TRUETYM_COLORS.mutedInk;
              ctx.font = "700 22px Manrope, sans-serif";
              ctx.fillText(String(i + 1), gx + 14, gy + 30);
            }
          }}
        />

        {/* Extruded 3D Approved Blocks popping out of matched Calendar Cells */}
        {Array.from({ length: 28 }, (_, dayIdx) => {
          const matchedReq = REQUESTS.find((r) =>
            r.calendarCells.includes(dayIdx),
          );
          if (!matchedReq) return null;

          const blockSpring = spring({
            frame: frame - (matchedReq.approveFrame + 4),
            fps,
            config: { damping: 14, stiffness: 165 },
          });
          if (blockSpring <= 0.03) return null;

          const col = dayIdx % 7;
          const row = Math.floor(dayIdx / 7);
          const x = -3.33 + col * 1.11;
          const y = 0.61 - row * 0.61;

          return (
            <TexturedCard3D
              key={dayIdx}
              width={0.96}
              height={0.23}
              depth={0.14}
              radius={0.07}
              chassisColor={matchedReq.tagColor}
              position={[x, y, 0.14 + blockSpring * 0.1]}
              scale={blockSpring}
              pixelWidth={240}
              pixelHeight={88}
              deps={[]}
              draw={(ctx, w, h) => {
                ctx.fillStyle = matchedReq.tagColor;
                ctx.fillRect(0, 0, w, h);
                ctx.fillStyle = "#FFFFFF";
                ctx.font = "800 30px Manrope, sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(
                  dayIdx === 23 ? "HOLIDAY ✓" : "APPROVED ✓",
                  w / 2,
                  h / 2 + 11,
                );
              }}
            />
          );
        })}
      </group>

      {/* FRONT: 3D Pipeline Conveyor + Unified Approval Inbox */}
      <group position={[0, -1.08, 0.85]}>
        {/* Pipeline Conveyor Base */}
        <RoundedBox3D
          width={5.1}
          height={1.15}
          depth={0.34}
          radius={0.22}
          color="#FFFFFF"
          position={[-1.45, 0, 0]}
        />
        <RoundedBox3D
          width={5.16}
          height={1.21}
          depth={0.22}
          radius={0.24}
          color={TRUETYM_COLORS.emerald}
          position={[-1.45, 0, -0.04]}
        />

        {/* 3D Animated Chevron Rollers */}
        {Array.from({ length: 8 }, (_, c) => {
          const offset = ((frame * 0.045 + c * 0.65) % 4.6) - 2.3;
          return (
            <mesh
              key={c}
              position={[-1.45 + offset, 0, 0.19]}
              rotation={[0, 0, -Math.PI / 4]}
            >
              <boxGeometry args={[0.16, 0.16, 0.04]} />
              <meshStandardMaterial
                color={TRUETYM_COLORS.mintSurface}
                emissive={TRUETYM_COLORS.emerald}
                emissiveIntensity={0.2}
              />
            </mesh>
          );
        })}

        {/* Request Cards gliding along conveyor into Inbox */}
        {REQUESTS.map((req, idx) => {
          const travel = interpolate(
            frame,
            [req.arriveFrame, req.arriveFrame + 24],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.22, 1, 0.36, 1),
            },
          );
          const approved = frame >= req.approveFrame;
          const swipeOut = interpolate(
            frame,
            [req.approveFrame, req.approveFrame + 18],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.4, 0, 0.2, 1),
            },
          );

          const x =
            interpolate(travel, [0, 1], [-4.8, -0.35 - idx * 0.06]) +
            interpolate(swipeOut, [0, 1], [0, 2.3]);
          const z = 0.34 + idx * 0.04 - swipeOut * 0.2;
          const opacity =
            interpolate(travel, [0, 0.15], [0, 1], {
              extrapolateRight: "clamp",
            }) *
            interpolate(swipeOut, [0.55, 1], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });

          if (opacity <= 0.02) return null;

          return (
            <TexturedCard3D
              key={req.title}
              width={2.15}
              height={0.82}
              depth={0.14}
              radius={0.16}
              chassisColor={
                approved ? TRUETYM_COLORS.emerald : TRUETYM_COLORS.mintBorder
              }
              position={[x, 0, z]}
              scale={1 - swipeOut * 0.2}
              opacity={opacity}
              pixelWidth={520}
              pixelHeight={200}
              deps={[approved]}
              draw={(ctx, w, h) => {
                ctx.fillStyle = approved ? "#ECFDF5" : "#FFFFFF";
                drawRoundedRect(ctx, 6, 6, w - 12, h - 12, 26);
                ctx.fill();

                ctx.fillStyle = TRUETYM_COLORS.forest;
                ctx.font = "800 34px Manrope, sans-serif";
                ctx.fillText(req.title, 28, 78);

                ctx.fillStyle = TRUETYM_COLORS.mutedInk;
                ctx.font = "600 26px Manrope, sans-serif";
                ctx.fillText(req.sub, 28, 134);

                ctx.fillStyle = approved ? TRUETYM_COLORS.emerald : "#D1FAE5";
                ctx.beginPath();
                ctx.arc(w - 58, h / 2, 34, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = approved ? "#FFFFFF" : req.tagColor;
                ctx.font = "800 38px Manrope, sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(approved ? "✓" : "→", w - 58, h / 2 + 13);
              }}
            />
          );
        })}

        {/* RIGHT: Deep-Forest 3D One Approval Inbox Vault */}
        <group position={[2.45, 0, 0.12]}>
          <RoundedBox3D
            width={3.15}
            height={1.45}
            depth={0.44}
            radius={0.24}
            color={TRUETYM_COLORS.lime}
            position={[0, 0, -0.04]}
          />
          <TexturedCard3D
            width={3.02}
            height={1.32}
            depth={0.38}
            radius={0.2}
            chassisColor={TRUETYM_COLORS.forest}
            pixelWidth={680}
            pixelHeight={290}
            deps={[approvedCount]}
            draw={(ctx, w, h) => {
              ctx.fillStyle = TRUETYM_COLORS.forest;
              ctx.fillRect(0, 0, w, h);

              ctx.fillStyle = "#FFFFFF";
              ctx.font = "800 44px Manrope, sans-serif";
              ctx.fillText("One Approval Inbox", 34, 118);

              ctx.fillStyle = TRUETYM_COLORS.lime;
              ctx.font = "700 32px Manrope, sans-serif";
              const msg =
                approvedCount === 3
                  ? "3 / 3 Approved ✓"
                  : approvedCount === 2
                    ? "2 / 3 Approved ✓"
                    : approvedCount === 1
                      ? "1 / 3 Approved ✓"
                      : "Swipe to approve";
              ctx.fillText(msg, 34, 182);
            }}
          />
          {/* 3D Manager Avatar nudging on each approval */}
          <Avatar3D
            position={[1.05 + swipeOffset, 0.18, 0.34]}
            scale={0.72}
            shirtColor="#19A16F"
            hairColor="#123526"
            status="green"
            showCheck
            rotation={[0, -0.35, 0]}
          />
        </group>
      </group>
    </>
  );
};

const Scene5Leave3DInner: React.FC = () => {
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
        <Scene5Leave3DWorld />
      </ThreeCanvas>

      <SceneCaptionPill name="Scene 5 3D caption">
        Leave · Holidays · Approvals
      </SceneCaptionPill>
    </div>
  );
};

export const Scene5Leave3D = Interactive.create({
  Component: Scene5Leave3DInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
