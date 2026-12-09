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
  useCanvasTexture,
  useStaticTexture,
} from "../components3d/TrueTym3DPrimitives";
import { TRUETYM_COLORS } from "../theme";

const Scene6Payroll3DWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fullLogoTex = useStaticTexture("truetym-logo.png");

  const badges = [
    { label: "+ Overtime", x: -4.02, frame: 20 },
    { label: "− Deductions", x: -2.76, frame: 40 },
    { label: "✓ Tax", x: -1.56, frame: 60 },
  ];

  const timesheetStack = spring({
    frame: frame - 28,
    fps,
    config: { damping: 16, stiffness: 135 },
  });

  // Phase 2 (84..138): True 3D Flip/Fold from Timesheet (front) -> Payslip (back)
  const foldProgress = interpolate(frame, [84, 138], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });

  const totalLockSpring = spring({
    frame: frame - 166,
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const countValue = Math.round(
    interpolate(frame, [144, 192], [0, 1482500], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }),
  );
  const formattedRupees = countValue.toLocaleString("en-IN");

  const fanTargets = [
    { x: 2.75, y: 1.38, z: 0.25, rot: 0.12, name: "Aarav", shirt: "#19A16F" },
    { x: 3.05, y: 0.52, z: 0.45, rot: 0.04, name: "Maya", shirt: "#1C4E39" },
    { x: 3.05, y: -0.34, z: 0.45, rot: -0.05, name: "Rohan", shirt: "#22C58B" },
    { x: 2.75, y: -1.2, z: 0.25, rot: -0.14, name: "Priya", shirt: "#19A16F" },
  ];

  // Textures for front (Timesheet) and back (Payslip) of the flipping 3D monolith
  const timesheetTex = useCanvasTexture(
    640,
    760,
    (ctx, w, h) => {
      ctx.fillStyle = "#FFFFFF";
      drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 36);
      ctx.fill();

      ctx.fillStyle = TRUETYM_COLORS.forest;
      ctx.font = "800 44px Manrope, sans-serif";
      ctx.fillText("TIMESHEET", 44, 88);

      ctx.fillStyle = TRUETYM_COLORS.mintSurface;
      drawRoundedRect(ctx, w - 210, 44, 170, 56, 28);
      ctx.fill();
      ctx.fillStyle = TRUETYM_COLORS.emerald;
      ctx.font = "800 30px Manrope, sans-serif";
      ctx.fillText("168 hrs ✓", w - 190, 82);

      const rows = [
        { label: "Regular Hours", val: "160.0 h" },
        { label: "Overtime (1.5x)", val: "8.0 h" },
        { label: "Leave Paid", val: "8.0 h" },
        { label: "Attendance Sync", val: "100%" },
      ];
      rows.forEach((r, idx) => {
        const y = 148 + idx * 124;
        ctx.fillStyle = TRUETYM_COLORS.mintBg;
        drawRoundedRect(ctx, 40, y, w - 80, 96, 24);
        ctx.fill();
        ctx.fillStyle = TRUETYM_COLORS.ink;
        ctx.font = "700 32px Manrope, sans-serif";
        ctx.fillText(r.label, 68, y + 58);

        ctx.fillStyle = TRUETYM_COLORS.emerald;
        ctx.textAlign = "right";
        ctx.fillText(r.val, w - 68, y + 58);
        ctx.textAlign = "left";
      });

      ctx.fillStyle = TRUETYM_COLORS.mutedInk;
      ctx.font = "800 28px Manrope, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Folding into Payroll...", w / 2, h - 52);
    },
    [],
  );

  const payslipTex = useCanvasTexture(
    640,
    760,
    (ctx, w, h) => {
      ctx.fillStyle = TRUETYM_COLORS.forest;
      drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 36);
      ctx.fill();

      ctx.fillStyle = TRUETYM_COLORS.lime;
      drawRoundedRect(ctx, w - 245, 44, 205, 56, 28);
      ctx.fill();
      ctx.fillStyle = TRUETYM_COLORS.forestDeep;
      ctx.font = "800 26px Manrope, sans-serif";
      ctx.fillText("PAYSLIP · PAID", w - 230, 81);

      const rows = [
        { label: "Gross Earnings", val: "₹ 84,500", color: "#FFFFFF" },
        { label: "Overtime Bonus", val: "+ ₹ 6,200", color: TRUETYM_COLORS.lime },
        { label: "PF & Tax (TDS)", val: "− ₹ 8,450", color: "#A7F3D0" },
      ];
      rows.forEach((r, idx) => {
        const y = 165 + idx * 130;
        ctx.fillStyle = "rgba(255,255,255,0.1)";
        drawRoundedRect(ctx, 40, y, w - 80, 98, 24);
        ctx.fill();
        ctx.fillStyle = r.color;
        ctx.font = "700 32px Manrope, sans-serif";
        ctx.fillText(r.label, 68, y + 60);

        ctx.textAlign = "right";
        ctx.fillText(r.val, w - 68, y + 60);
        ctx.textAlign = "left";
      });

      ctx.strokeStyle = "rgba(255,255,255,0.25)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(44, h - 150);
      ctx.lineTo(w - 44, h - 150);
      ctx.stroke();

      ctx.fillStyle = "rgba(255,255,255,0.82)";
      ctx.font = "700 32px Manrope, sans-serif";
      ctx.fillText("Net Credit", 44, h - 74);

      ctx.fillStyle = TRUETYM_COLORS.lime;
      ctx.font = "800 48px Manrope, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText("₹ 82,250 ✓", w - 44, h - 68);
    },
    [],
  );

  // Subtle camera pan following the flow from conveyor -> payslip -> fanned cards
  const camX = interpolate(frame, [0, 100, 214], [-0.85, 0.15, 0.55]);
  const camY = interpolate(frame, [0, 214], [0.85, 0.45]);

  return (
    <>
      <color attach="background" args={["#FFFFFF"]} />
      <CameraRig position={[camX, camY, 8.75]} lookAt={[0.15, 0.1, 0]} fov={36} />
      <StudioLights />

      <mesh position={[0, -2.2, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 18]} />
        <meshStandardMaterial color="#EDFBF3" roughness={0.95} />
      </mesh>

      {/* LEFT: 3D Conveyor Belt carrying Green Checkmark Discs */}
      <group position={[-2.85, 0.18, 0]}>
        <RoundedBox3D
          width={3.1}
          height={0.56}
          depth={0.8}
          radius={0.26}
          color={TRUETYM_COLORS.mintSurface}
        />
        <RoundedBox3D
          width={3.14}
          height={0.44}
          depth={0.84}
          radius={0.2}
          color={TRUETYM_COLORS.mintBorder}
          position={[0, -0.06, 0]}
        />

        {/* Conveyor Rollers */}
        {Array.from({ length: 8 }, (_, r) => (
          <mesh
            key={r}
            position={[-1.25 + r * 0.36, 0.15, 0.43]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.06, 0.06, 0.06, 16]} />
            <meshStandardMaterial color={TRUETYM_COLORS.emerald} />
          </mesh>
        ))}

        {/* Moving 3D Checkmark Discs */}
        {[0, 1, 2, 3, 4].map((c) => {
          const checkProg = interpolate(
            frame,
            [c * 14, c * 14 + 62],
            [0, 1],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          );
          const cx = interpolate(checkProg, [0, 1], [-1.5, 1.5]);
          const op = interpolate(checkProg, [0, 0.1, 0.85, 1], [0, 1, 1, 0]);
          if (op <= 0.02) return null;

          return (
            <group key={c} position={[cx, 0.42, 0]} scale={op}>
              <mesh castShadow>
                <cylinderGeometry args={[0.24, 0.24, 0.1, 24]} />
                <meshStandardMaterial
                  color={TRUETYM_COLORS.emerald}
                  emissive={TRUETYM_COLORS.emerald}
                  emissiveIntensity={0.2}
                />
              </mesh>
              <mesh position={[-0.04, 0.06, 0]} rotation={[0, 0, -Math.PI / 4]}>
                <boxGeometry args={[0.045, 0.11, 0.04]} />
                <meshStandardMaterial color="#FFFFFF" />
              </mesh>
              <mesh position={[0.04, 0.08, 0]} rotation={[0, 0, Math.PI / 4]}>
                <boxGeometry args={[0.045, 0.18, 0.04]} />
                <meshStandardMaterial color="#FFFFFF" />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Floating Conveyor Badges: Overtime, Deductions, Tax */}
      {badges.map((b) => {
        const bPop = spring({
          frame: frame - b.frame,
          fps,
          config: { damping: 13, stiffness: 170 },
        });
        if (bPop <= 0.02) return null;

        return (
          <TexturedCard3D
            key={b.label}
            width={1.16}
            height={0.38}
            depth={0.1}
            radius={0.16}
            chassisColor={TRUETYM_COLORS.lime}
            position={[b.x, 0.95 + (1 - bPop) * 0.4, 0.35]}
            scale={bPop}
            pixelWidth={320}
            pixelHeight={100}
            deps={[]}
            draw={(ctx, w, h) => {
              ctx.fillStyle = TRUETYM_COLORS.forest;
              drawRoundedRect(ctx, 5, 5, w - 10, h - 10, 44);
              ctx.fill();
              ctx.fillStyle = TRUETYM_COLORS.lime;
              ctx.font = "800 38px Manrope, sans-serif";
              ctx.textAlign = "center";
              ctx.fillText(b.label, w / 2, h / 2 + 13);
            }}
          />
        );
      })}

      {/* CENTER: 3D Origami Flip Timesheet -> Payslip Monolith */}
      <group
        position={[
          0.35,
          0.35,
          0.35 + Math.sin(foldProgress * Math.PI) * 0.85,
        ]}
        rotation={[
          Math.sin(foldProgress * Math.PI) * 0.28,
          interpolate(foldProgress, [0, 1], [0, Math.PI]),
          0,
        ]}
        scale={
          interpolate(timesheetStack, [0, 1], [0.55, 1]) *
          (1 + Math.sin(foldProgress * Math.PI) * 0.08)
        }
      >
        <RoundedBox3D
          width={2.28}
          height={2.72}
          depth={0.22}
          radius={0.2}
          color={
            foldProgress >= 0.5 ? TRUETYM_COLORS.lime : TRUETYM_COLORS.emerald
          }
        >
          {/* Front Face: Timesheet */}
          <mesh position={[0, 0, 0.115]}>
            <planeGeometry args={[2.16, 2.6]} />
            <meshBasicMaterial map={timesheetTex} transparent />
          </mesh>

          {/* Back Face: Payslip (visible after 90deg flip) */}
          <group position={[0, 0, -0.115]} rotation={[0, Math.PI, 0]}>
            <mesh>
              <planeGeometry args={[2.16, 2.6]} />
              <meshBasicMaterial map={payslipTex} transparent />
            </mesh>
            {fullLogoTex && (
              <mesh position={[-0.45, 1.06, 0.008]}>
                <planeGeometry args={[0.92, 0.2]} />
                <meshBasicMaterial map={fullLogoTex} transparent />
              </mesh>
            )}
          </group>
        </RoundedBox3D>
      </group>

      {/* RIGHT: Payslips fanning out to 4 Avatars in 3D space */}
      {fanTargets.map((ft, idx) => {
        const itemSpring = spring({
          frame: frame - (140 + idx * 7),
          fps,
          config: { damping: 14, stiffness: 145 },
        });
        if (itemSpring <= 0.02) return null;

        const px = interpolate(itemSpring, [0, 1], [0.3, ft.x]);
        const py = interpolate(itemSpring, [0, 1], [0.25, ft.y]);
        const pz = interpolate(itemSpring, [0, 1], [0.1, ft.z]);

        return (
          <TexturedCard3D
            key={ft.name}
            width={2.25}
            height={0.62}
            depth={0.12}
            radius={0.16}
            chassisColor={TRUETYM_COLORS.emerald}
            position={[px, py, pz]}
            rotation={[0, -0.18 * itemSpring, ft.rot * itemSpring]}
            scale={interpolate(itemSpring, [0, 1], [0.35, 1])}
            pixelWidth={540}
            pixelHeight={150}
            deps={[]}
            draw={(ctx, w, h) => {
              ctx.fillStyle = "#FFFFFF";
              drawRoundedRect(ctx, 6, 6, w - 12, h - 12, 24);
              ctx.fill();

              // Avatar circle
              ctx.fillStyle = TRUETYM_COLORS.mintSurface;
              ctx.beginPath();
              ctx.arc(62, h / 2, 38, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = ft.shirt;
              ctx.beginPath();
              ctx.arc(62, h / 2 + 16, 24, Math.PI, 0);
              ctx.fill();
              ctx.fillStyle = "#F5C6A5";
              ctx.beginPath();
              ctx.arc(62, h / 2 - 8, 15, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = TRUETYM_COLORS.forest;
              ctx.font = "800 32px Manrope, sans-serif";
              ctx.fillText(ft.name, 120, 68);
              ctx.fillStyle = TRUETYM_COLORS.mutedInk;
              ctx.font = "600 24px Manrope, sans-serif";
              ctx.fillText("Payslip sent ✓", 120, 108);

              ctx.fillStyle = TRUETYM_COLORS.mintSurface;
              drawRoundedRect(ctx, w - 115, 36, 86, 76, 16);
              ctx.fill();
              ctx.fillStyle = TRUETYM_COLORS.forest;
              ctx.font = "800 28px Manrope, sans-serif";
              ctx.textAlign = "center";
              ctx.fillText("PDF", w - 72, 84);
            }}
          />
        );
      })}

      {/* LOWER-LEFT: Monthly Payroll Run · Locked ₹ 14,82,500 Monolith */}
      {frame >= 144 && (
        <TexturedCard3D
          width={2.82}
          height={1.06}
          depth={0.22}
          radius={0.2}
          chassisColor={TRUETYM_COLORS.lime}
          position={[-2.48, -1.12, 0.55]}
          rotation={[0, 0.14, 0]}
          scale={interpolate(totalLockSpring, [0, 1], [0.8, 1])}
          opacity={interpolate(frame, [144, 158], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}
          pixelWidth={680}
          pixelHeight={240}
          deps={[formattedRupees]}
          draw={(ctx, w, h) => {
            ctx.fillStyle = TRUETYM_COLORS.forest;
            drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 28);
            ctx.fill();

            ctx.fillStyle = "rgba(255,255,255,0.78)";
            ctx.font = "700 26px Manrope, sans-serif";
            ctx.fillText("MONTHLY PAYROLL RUN · LOCKED", 38, 72);

            ctx.fillStyle = TRUETYM_COLORS.lime;
            ctx.font = "800 74px Manrope, sans-serif";
            ctx.fillText(`₹ ${formattedRupees}`, 38, 174);
          }}
        />
      )}
    </>
  );
};

const Scene6Payroll3DInner: React.FC = () => {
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
        <Scene6Payroll3DWorld />
      </ThreeCanvas>

      <SceneCaptionPill name="Scene 6 3D caption">
        Timesheets → Payroll, automatically
      </SceneCaptionPill>
    </div>
  );
};

export const Scene6Payroll3D = Interactive.create({
  Component: Scene6Payroll3DInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
