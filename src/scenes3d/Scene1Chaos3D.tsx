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
import {
  CameraRig,
  RoundedBox3D,
  StudioLights,
  TexturedCard3D,
  drawRoundedRect,
} from "../components3d/TrueTym3DPrimitives";
import { TRUETYM_COLORS } from "../theme";

const Scene1Chaos3DWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Four beats aligned to VO:
  // 1) "Attendance on paper" -> frame 10
  // 2) "Leave requests on WhatsApp" -> frame 48
  // 3) "Shifts on a whiteboard" -> frame 105
  // 4) "And payroll? A spreadsheet nobody trusts." -> frame 158 (turns red 175-212)
  const paperSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const chatSpring = spring({
    frame: frame - 48,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const boardSpring = spring({
    frame: frame - 105,
    fps,
    config: { damping: 14, stiffness: 115 },
  });
  const sheetSpring = spring({
    frame: frame - 158,
    fps,
    config: { damping: 13, stiffness: 125 },
  });

  const deskTiltRad = interpolate(
    frame,
    [18, 68, 118, 168, 210],
    [0, 0.015, 0.032, 0.05, 0.072],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );

  const tremorIntensity = interpolate(frame, [188, 215, 240], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeX = Math.sin(frame * 1.9) * 0.045 * tremorIntensity;
  const shakeY = Math.cos(frame * 2.5) * 0.03 * tremorIntensity;

  const redMix = interpolate(frame, [175, 212], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stressLevel = interpolate(frame, [55, 195], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const minuteAngle = -(frame * 3.5 * Math.PI) / 180;

  // Dynamic 3D camera push-in & subtle dramatic tilt
  const camZ = interpolate(frame, [0, 250], [9.6, 8.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const camX = interpolate(frame, [0, 250], [-0.4, 0.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camY = interpolate(frame, [0, 250], [2.4, 1.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <color attach="background" args={["#F6FAF7"]} />
      <fog attach="fog" args={["#F6FAF7", 14, 28]} />
      <CameraRig
        position={[camX + shakeX, camY + shakeY, camZ]}
        lookAt={[0, 0.3, 0]}
        fov={36}
      />
      <StudioLights />

      {/* Red warning glow when spreadsheet turns critical */}
      {redMix > 0.1 && (
        <pointLight
          position={[2.4, 0.6, 2.2]}
          color={TRUETYM_COLORS.redAlert}
          intensity={redMix * 4.5}
          distance={6}
        />
      )}

      {/* Room Floor & Back Wall */}
      <mesh position={[0, -1.75, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 20]} />
        <meshStandardMaterial color="#E4EFE9" roughness={0.85} />
      </mesh>
      <mesh position={[0, 3.2, -3.5]} receiveShadow>
        <planeGeometry args={[30, 14]} />
        <meshStandardMaterial color="#EEF6F1" roughness={0.9} />
      </mesh>

      {/* 3D Ticking Wall Clock */}
      <group position={[-3.3, 2.25, -2.6]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.72, 0.72, 0.14, 36]} />
          <meshStandardMaterial color={TRUETYM_COLORS.forest} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.08]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.62, 0.62, 0.02, 36]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
        </mesh>
        {/* Hour hand */}
        <group position={[0, 0, 0.11]} rotation={[0, 0, minuteAngle * 0.2]}>
          <mesh position={[0, 0.14, 0]}>
            <boxGeometry args={[0.05, 0.3, 0.03]} />
            <meshStandardMaterial color={TRUETYM_COLORS.forest} />
          </mesh>
        </group>
        {/* Minute hand */}
        <group position={[0, 0, 0.13]} rotation={[0, 0, minuteAngle]}>
          <mesh position={[0, 0.21, 0]}>
            <boxGeometry args={[0.036, 0.44, 0.03]} />
            <meshStandardMaterial color={TRUETYM_COLORS.emerald} />
          </mesh>
        </group>
        <mesh position={[0, 0, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.055, 0.055, 0.04, 16]} />
          <meshStandardMaterial color={TRUETYM_COLORS.forest} />
        </mesh>
      </group>

      {/* Main Desk + HR Character Stage (tilts progressively under clutter weight) */}
      <group position={[0, -0.75, 0]} rotation={[0, 0, deskTiltRad]}>
        {/* Stylized 3D HR Character behind desk */}
        <group position={[0, 0.85, -0.75]}>
          {/* Chair back */}
          <RoundedBox3D
            width={1.25}
            height={1.45}
            depth={0.18}
            radius={0.22}
            color="#285F47"
            position={[0, 0.35, -0.35]}
          />
          {/* Torso */}
          <mesh position={[0, -0.02, 0]} castShadow>
            <capsuleGeometry args={[0.42, 0.52, 10, 20]} />
            <meshStandardMaterial color={TRUETYM_COLORS.emerald} roughness={0.45} />
          </mesh>
          {/* White Collar */}
          <mesh position={[0, 0.36, 0.24]} rotation={[0.4, 0, 0]}>
            <coneGeometry args={[0.2, 0.22, 3]} />
            <meshStandardMaterial color="#FFFFFF" />
          </mesh>
          {/* Neck & Head */}
          <mesh position={[0, 0.56, 0]} castShadow>
            <cylinderGeometry args={[0.13, 0.15, 0.24, 16]} />
            <meshStandardMaterial color="#F2BE9B" roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.92, 0]} castShadow>
            <sphereGeometry args={[0.38, 28, 28]} />
            <meshStandardMaterial color="#F6C8A8" roughness={0.5} />
          </mesh>
          {/* Hair */}
          <mesh position={[0, 1.06, -0.04]} castShadow>
            <sphereGeometry args={[0.4, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
            <meshStandardMaterial color="#173D2D" roughness={0.65} />
          </mesh>
          {/* Eyes & Stressed Brows */}
          <mesh position={[-0.13, 0.93, 0.34]}>
            <sphereGeometry args={[0.042 + stressLevel * 0.014, 14, 14]} />
            <meshStandardMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[0.13, 0.93, 0.34]}>
            <sphereGeometry args={[0.042 + stressLevel * 0.014, 14, 14]} />
            <meshStandardMaterial color="#FFFFFF" />
          </mesh>
          <mesh position={[-0.13, 0.93, 0.37]}>
            <sphereGeometry args={[0.024, 12, 12]} />
            <meshStandardMaterial color={TRUETYM_COLORS.ink} />
          </mesh>
          <mesh position={[0.13, 0.93, 0.37]}>
            <sphereGeometry args={[0.024, 12, 12]} />
            <meshStandardMaterial color={TRUETYM_COLORS.ink} />
          </mesh>
          {/* Eyebrows angling up with stress */}
          <mesh
            position={[-0.14, 1.04 + stressLevel * 0.03, 0.36]}
            rotation={[0, 0, 0.1 + stressLevel * 0.35]}
          >
            <boxGeometry args={[0.14, 0.032, 0.03]} />
            <meshStandardMaterial color="#173D2D" />
          </mesh>
          <mesh
            position={[0.14, 1.04 + stressLevel * 0.03, 0.36]}
            rotation={[0, 0, -0.1 - stressLevel * 0.35]}
          >
            <boxGeometry args={[0.14, 0.032, 0.03]} />
            <meshStandardMaterial color="#173D2D" />
          </mesh>
          {/* Mouth */}
          <mesh
            position={[0, 0.77, 0.35]}
            rotation={[0, 0, stressLevel * 0.15]}
          >
            <boxGeometry args={[0.15, 0.028, 0.03]} />
            <meshStandardMaterial color={TRUETYM_COLORS.ink} />
          </mesh>
          {/* Sweat drop when stressed */}
          {stressLevel > 0.25 && (
            <mesh position={[0.36, 1.08, 0.25]} scale={stressLevel}>
              <sphereGeometry args={[0.055, 14, 14]} />
              <meshStandardMaterial
                color="#60A5FA"
                roughness={0.2}
                transparent
                opacity={stressLevel}
              />
            </mesh>
          )}
          {/* Arms raising in overwhelm */}
          <mesh
            position={[-0.58, 0.1 + stressLevel * 0.28, 0.18]}
            rotation={[0.2, 0, 0.45 + stressLevel * 0.55]}
            castShadow
          >
            <capsuleGeometry args={[0.11, 0.48, 8, 12]} />
            <meshStandardMaterial color={TRUETYM_COLORS.emerald} />
          </mesh>
          <mesh
            position={[0.58, 0.1 + stressLevel * 0.28, 0.18]}
            rotation={[0.2, 0, -0.45 - stressLevel * 0.55]}
            castShadow
          >
            <capsuleGeometry args={[0.11, 0.48, 8, 12]} />
            <meshStandardMaterial color={TRUETYM_COLORS.emerald} />
          </mesh>
        </group>

        {/* 3D Desk Surface & Legs */}
        <RoundedBox3D
          width={6.4}
          height={0.24}
          depth={2.2}
          radius={0.1}
          color={TRUETYM_COLORS.forest}
          position={[0, 0, 0]}
        />
        <RoundedBox3D
          width={0.18}
          height={1.15}
          depth={0.18}
          radius={0.04}
          color="#143A2A"
          position={[-2.75, -0.68, 0.7]}
        />
        <RoundedBox3D
          width={0.18}
          height={1.15}
          depth={0.18}
          radius={0.04}
          color="#143A2A"
          position={[2.75, -0.68, 0.7]}
        />
        <RoundedBox3D
          width={0.18}
          height={1.15}
          depth={0.18}
          radius={0.04}
          color="#143A2A"
          position={[-2.75, -0.68, -0.7]}
        />
        <RoundedBox3D
          width={0.18}
          height={1.15}
          depth={0.18}
          radius={0.04}
          color="#143A2A"
          position={[2.75, -0.68, -0.7]}
        />

        {/* 3D Laptop on Desk */}
        <group position={[0, 0.16, 0.1]}>
          <RoundedBox3D
            width={1.32}
            height={0.06}
            depth={0.85}
            radius={0.04}
            color="#E2E8F0"
          />
          <group position={[0, 0.36, -0.38]} rotation={[-0.22, 0, 0]}>
            <RoundedBox3D
              width={1.32}
              height={0.78}
              depth={0.06}
              radius={0.05}
              color="#FFFFFF"
            >
              <mesh position={[0, 0, 0.036]}>
                <circleGeometry args={[0.14, 24]} />
                <meshStandardMaterial
                  color={TRUETYM_COLORS.emerald}
                  emissive={TRUETYM_COLORS.emerald}
                  emissiveIntensity={0.25}
                />
              </mesh>
            </RoundedBox3D>
          </group>
        </group>

        {/* OBJECT 1: 3D Paper Register Stack (flies in from left) */}
        <group
          position={[
            interpolate(paperSpring, [0, 1], [-6.2, -2.05]),
            interpolate(paperSpring, [0, 1], [2.4, 0.92]),
            interpolate(paperSpring, [0, 1], [1.6, 0.55]),
          ]}
          rotation={[
            interpolate(paperSpring, [0, 1], [0.4, -0.14]),
            interpolate(paperSpring, [0, 1], [-0.5, 0.24]),
            interpolate(paperSpring, [0, 1], [0.45, 0.15]),
          ]}
          scale={interpolate(paperSpring, [0, 1], [0.4, 1])}
        >
          {/* Back stacked sheets */}
          <RoundedBox3D
            width={1.85}
            height={1.38}
            depth={0.08}
            radius={0.1}
            color="#E2E8F0"
            position={[-0.08, -0.05, -0.12]}
            rotation={[0, 0, 0.08]}
          />
          <TexturedCard3D
            width={1.85}
            height={1.38}
            depth={0.1}
            chassisColor="#CBD5E1"
            pixelWidth={640}
            pixelHeight={480}
            deps={[]}
            draw={(ctx, w, h) => {
              ctx.fillStyle = "#FFFFFF";
              drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 24);
              ctx.fill();
              ctx.fillStyle = "#334155";
              ctx.font = "800 32px Manrope, sans-serif";
              ctx.fillText("ATTENDANCE REGISTER", 36, 64);

              const rows = ["9:15?", "??:??", "9:20?", "ABS?", "8:55?"];
              rows.forEach((val, idx) => {
                const y = 124 + idx * 66;
                ctx.strokeStyle = "#CBD5E1";
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(36, y + 18);
                ctx.lineTo(w - 36, y + 18);
                ctx.stroke();

                ctx.fillStyle = "#64748B";
                ctx.font = "600 26px Manrope, sans-serif";
                ctx.fillText(`#0${idx + 1}  ___________`, 36, y);

                ctx.fillStyle = idx % 2 === 0 ? "#EF4444" : "#334155";
                ctx.font = "800 26px Manrope, sans-serif";
                ctx.fillText(val, w - 130, y);
              });
            }}
          />
          {/* Yellow Sticky Note */}
          <TexturedCard3D
            width={0.68}
            height={0.56}
            depth={0.07}
            radius={0.05}
            chassisColor="#EAB308"
            position={[0.78, 0.58, 0.12]}
            rotation={[0, 0, -0.2]}
            pixelWidth={240}
            pixelHeight={200}
            deps={[]}
            draw={(ctx, w, h) => {
              ctx.fillStyle = "#FEF08A";
              ctx.fillRect(0, 0, w, h);
              ctx.fillStyle = "#713F12";
              ctx.font = "800 32px Manrope, sans-serif";
              ctx.fillText("Sign", 24, 78);
              ctx.fillText("missing!!", 24, 122);
            }}
          />
        </group>

        {/* OBJECT 2: 3D WhatsApp-style Chat Bubble Stack (flies in from right) */}
        <group
          position={[
            interpolate(chatSpring, [0, 1], [6.4, 2.2]),
            interpolate(chatSpring, [0, 1], [3.3, 2.15]),
            interpolate(chatSpring, [0, 1], [1.4, 0.25]),
          ]}
          rotation={[
            0.05,
            interpolate(chatSpring, [0, 1], [0.6, -0.24]),
            interpolate(chatSpring, [0, 1], [-0.3, -0.06]),
          ]}
          scale={interpolate(chatSpring, [0, 1], [0.4, 0.94])}
        >
          {[
            { msg: "Hey, on sick leave today", bg: "#FFFFFF", border: "#CBD5E1", y: 0.62, x: -0.08 },
            { msg: "Half day approved?? Pls confirm", bg: "#DCFCE7", border: "#86EFAC", y: 0.2, x: 0.1 },
            { msg: "Swapped my shift w/ Raj!", bg: "#FFFFFF", border: "#CBD5E1", y: -0.22, x: -0.06 },
            { msg: "URGENT: Leave balance wrong!!", bg: "#FEF2F2", border: "#FCA5A5", y: -0.64, x: 0.08 },
          ].map((item, idx) => (
            <TexturedCard3D
              key={idx}
              width={2.15}
              height={0.34}
              depth={0.12}
              radius={0.14}
              chassisColor={item.border}
              position={[item.x, item.y, idx * 0.04]}
              pixelWidth={680}
              pixelHeight={112}
              deps={[]}
              draw={(ctx, w, h) => {
                ctx.fillStyle = item.bg;
                drawRoundedRect(ctx, 6, 6, w - 12, h - 12, 26);
                ctx.fill();
                ctx.fillStyle = TRUETYM_COLORS.ink;
                ctx.font = "700 32px Manrope, sans-serif";
                ctx.fillText(item.msg, 28, 66);
              }}
            />
          ))}
          {/* 3D Red 99+ Badge */}
          <TexturedCard3D
            width={0.62}
            height={0.34}
            depth={0.12}
            radius={0.15}
            chassisColor={TRUETYM_COLORS.redAlert}
            position={[1.04, 0.85, 0.24]}
            pixelWidth={200}
            pixelHeight={110}
            deps={[]}
            draw={(ctx, w, h) => {
              ctx.fillStyle = TRUETYM_COLORS.redAlert;
              ctx.fillRect(0, 0, w, h);
              ctx.fillStyle = "#FFFFFF";
              ctx.font = "800 54px Manrope, sans-serif";
              ctx.textAlign = "center";
              ctx.fillText("99+", w / 2, h / 2 + 18);
            }}
          />
        </group>

        {/* OBJECT 3: 3D Scribbled Whiteboard (flies in from top-left behind desk) */}
        <group
          position={[
            interpolate(boardSpring, [0, 1], [-4.5, -1.65]),
            interpolate(boardSpring, [0, 1], [4.5, 2.25]),
            interpolate(boardSpring, [0, 1], [-1.5, -0.55]),
          ]}
          rotation={[
            0.08,
            interpolate(boardSpring, [0, 1], [-0.4, 0.16]),
            interpolate(boardSpring, [0, 1], [0.35, 0.1]),
          ]}
          scale={interpolate(boardSpring, [0, 1], [0.45, 1])}
        >
          <TexturedCard3D
            width={2.4}
            height={1.45}
            depth={0.14}
            radius={0.14}
            chassisColor="#475569"
            pixelWidth={768}
            pixelHeight={460}
            deps={[]}
            draw={(ctx, w, h) => {
              ctx.fillStyle = "#FFFFFF";
              drawRoundedRect(ctx, 14, 14, w - 28, h - 28, 22);
              ctx.fill();
              ctx.fillStyle = "#334155";
              ctx.font = "800 28px Manrope, sans-serif";
              ctx.fillText("WEEKLY SHIFTS (DO NOT ERASE!)", 36, 58);

              // Grid
              ctx.fillStyle = "#F8FAFC";
              ctx.strokeStyle = "#94A3B8";
              ctx.lineWidth = 4;
              ctx.fillRect(36, 82, w - 72, h - 118);
              ctx.strokeRect(36, 82, w - 72, h - 118);

              ctx.strokeStyle = "#CBD5E1";
              ctx.lineWidth = 3;
              for (let c = 1; c < 4; c++) {
                const gx = 36 + ((w - 72) / 4) * c;
                ctx.beginPath();
                ctx.moveTo(gx, 82);
                ctx.lineTo(gx, h - 36);
                ctx.stroke();
              }
              for (let r = 1; r < 3; r++) {
                const gy = 82 + ((h - 118) / 3) * r;
                ctx.beginPath();
                ctx.moveTo(36, gy);
                ctx.lineTo(w - 36, gy);
                ctx.stroke();
              }

              // Red scribbled crossings
              ctx.strokeStyle = "#EF4444";
              ctx.lineWidth = 8;
              ctx.lineCap = "round";
              ctx.beginPath();
              ctx.moveTo(65, 145);
              ctx.lineTo(175, 115);
              ctx.moveTo(60, 115);
              ctx.lineTo(180, 155);
              ctx.moveTo(430, 345);
              ctx.lineTo(680, 370);
              ctx.moveTo(580, 240);
              ctx.lineTo(690, 120);
              ctx.stroke();

              // Dashed arrow
              ctx.strokeStyle = TRUETYM_COLORS.forest;
              ctx.setLineDash([12, 10]);
              ctx.beginPath();
              ctx.moveTo(240, 130);
              ctx.quadraticCurveTo(340, 220, 480, 240);
              ctx.stroke();
              ctx.setLineDash([]);

              ctx.fillStyle = "#EF4444";
              ctx.font = "800 38px Manrope, sans-serif";
              ctx.fillText("DOUBLE BOOKED!", 215, 382);
            }}
          />
        </group>

        {/* OBJECT 4: 3D Payroll Spreadsheet turning RED */}
        <group
          position={[
            interpolate(sheetSpring, [0, 1], [6.4, 1.95]),
            interpolate(sheetSpring, [0, 1], [-1.2, 0.35]),
            interpolate(sheetSpring, [0, 1], [1.8, 0.95]),
          ]}
          rotation={[
            interpolate(sheetSpring, [0, 1], [-0.4, -0.1]),
            interpolate(sheetSpring, [0, 1], [0.5, -0.22]),
            interpolate(sheetSpring, [0, 1], [-0.35, -0.08]),
          ]}
          scale={interpolate(sheetSpring, [0, 1], [0.45, 0.98])}
        >
          <TexturedCard3D
            width={2.55}
            height={1.6}
            depth={0.14}
            radius={0.14}
            chassisColor={redMix > 0.45 ? TRUETYM_COLORS.redAlert : "#16A34A"}
            pixelWidth={800}
            pixelHeight={500}
            deps={[Math.round(redMix * 20)]}
            draw={(ctx, w, h) => {
              const isRed = redMix > 0.45;
              ctx.fillStyle = isRed ? "#FEF2F2" : "#FFFFFF";
              drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 22);
              ctx.fill();

              // Header
              ctx.fillStyle = isRed ? TRUETYM_COLORS.redAlert : "#15803D";
              drawRoundedRect(ctx, 8, 8, w - 16, 76, 20);
              ctx.fill();
              ctx.fillStyle = "#FFFFFF";
              ctx.font = "800 28px Manrope, sans-serif";
              ctx.fillText("Payroll_FINAL_v9_FIXED.xlsx", 28, 56);
              ctx.textAlign = "right";
              ctx.fillText(isRed ? "⚠ ERR" : "XLS", w - 28, 56);
              ctx.textAlign = "left";

              const table = [
                ["Emp", "Hours", "OT", "Net Pay"],
                ["A. Rao", "184", "#REF!", "₹ 48,???"],
                ["M. Sen", "160", "ERR", "#VALUE!"],
                ["TOTAL", "???", "ERR!", "MISMATCH"],
              ];

              const colX = [28, 225, 390, 565];
              const colW = [184, 152, 162, 205];
              table.forEach((row, rIdx) => {
                const ry = 104 + rIdx * 92;
                row.forEach((cell, cIdx) => {
                  const isErr = rIdx > 0 && cIdx >= 2;
                  ctx.fillStyle =
                    rIdx === 0
                      ? "#F1F5F9"
                      : isErr && redMix > 0.25
                        ? `rgba(239, 68, 68, ${0.18 + redMix * 0.28})`
                        : "#FFFFFF";
                  ctx.strokeStyle =
                    isErr && redMix > 0.25 ? "#EF4444" : "#CBD5E1";
                  ctx.lineWidth = 3;
                  drawRoundedRect(ctx, colX[cIdx], ry, colW[cIdx], 76, 12);
                  ctx.fill();
                  ctx.stroke();

                  ctx.fillStyle =
                    isErr && redMix > 0.25 ? "#B91C1C" : "#1E293B";
                  ctx.font = `${rIdx === 0 || isErr ? "800" : "600"} 26px Manrope, sans-serif`;
                  ctx.fillText(cell, colX[cIdx] + 16, ry + 48);
                });
              });
            }}
          />
        </group>
      </group>
    </>
  );
};

const Scene1Chaos3DInner: React.FC = () => {
  const { width, height } = useVideoConfig();

  return (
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
      <Scene1Chaos3DWorld />
    </ThreeCanvas>
  );
};

export const Scene1Chaos3D = Interactive.create({
  Component: Scene1Chaos3DInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
