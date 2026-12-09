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
  useStaticTexture,
} from "../components3d/TrueTym3DPrimitives";
import { TRUETYM_COLORS } from "../theme";

const Scene3Attendance3DWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const smallLogoTex = useStaticTexture("truetym-logo-small.png");

  // Phase 1 (0..66): 3D Phone glides in, taps Punch In -> ripple
  const phoneEnter = spring({
    frame: frame - 2,
    fps,
    config: { damping: 16, stiffness: 135 },
  });
  const thumbMove = spring({
    frame: frame - 16,
    fps,
    config: { damping: 15, stiffness: 155 },
  });
  const tapBounce = interpolate(frame, [32, 37, 43], [1, 0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const punchedIn = frame >= 36;
  const rippleProg = interpolate(frame, [36, 66], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Phase 2 (66..176): Camera cranes up & back -> 3D City Campus + Geofence
  const pullBack = interpolate(frame, [66, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.25, 1, 0.35, 1),
  });
  const geofenceScale = spring({
    frame: frame - 78,
    fps,
    config: { damping: 16, stiffness: 115 },
  });

  const inside1 = spring({ frame: frame - 96, fps, config: { damping: 14, stiffness: 145 } });
  const inside2 = spring({ frame: frame - 108, fps, config: { damping: 14, stiffness: 145 } });
  const inside3 = spring({ frame: frame - 120, fps, config: { damping: 14, stiffness: 145 } });
  const outsideEnter = spring({ frame: frame - 102, fps, config: { damping: 16, stiffness: 135 } });

  const bounceX = interpolate(
    frame,
    [116, 140, 152, 168],
    [4.4, 2.75, 3.85, 3.65],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    },
  );
  const isOutsideAmber = frame >= 136;

  // Camera crane interpolation between Phone view & Aerial Campus view
  const camX = interpolate(pullBack, [0, 1], [0.55, 0.25]);
  const camY = interpolate(pullBack, [0, 1], [0.5, 5.8]);
  const camZ = interpolate(pullBack, [0, 1], [6.4, 7.6]);

  const cityBlocks = [
    { x: -4.2, z: -2.8, w: 1.9, h: 0.75, d: 1.5 },
    { x: -1.8, z: -3.4, w: 1.5, h: 1.15, d: 1.3 },
    { x: 2.3, z: -3.2, w: 2.0, h: 0.9, d: 1.4 },
    { x: 4.6, z: -2.1, w: 1.4, h: 1.25, d: 1.7 },
    { x: -4.5, z: 2.4, w: 1.7, h: 0.85, d: 1.5 },
    { x: -2.0, z: 3.1, w: 1.8, h: 0.65, d: 1.3 },
    { x: 2.4, z: 2.9, w: 1.6, h: 0.95, d: 1.4 },
    { x: 4.8, z: 2.4, w: 1.5, h: 0.7, d: 1.4 },
  ];

  return (
    <>
      <color attach="background" args={["#F2FAF5"]} />
      <fog attach="fog" args={["#F2FAF5", 13, 28]} />
      <CameraRig
        position={[camX, camY, camZ]}
        lookAt={[0, interpolate(pullBack, [0, 1], [0.1, 0.2]), 0]}
        fov={36}
      />
      <StudioLights />

      {/* 3D City Map Ground + Roads + Extruded Mint Blocks */}
      {pullBack > 0.01 && (
        <group scale={interpolate(pullBack, [0, 1], [0.85, 1])}>
          <mesh position={[0, -0.6, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[28, 22]} />
            <meshStandardMaterial color="#F2FAF5" roughness={0.92} />
          </mesh>

          {/* Roads */}
          <mesh position={[0, -0.58, -1.9]} rotation={[-Math.PI / 2, 0, 0.04]} receiveShadow>
            <planeGeometry args={[24, 0.42]} />
            <meshStandardMaterial color="#DCEEE3" />
          </mesh>
          <mesh position={[0, -0.58, 1.9]} rotation={[-Math.PI / 2, 0, -0.05]} receiveShadow>
            <planeGeometry args={[24, 0.42]} />
            <meshStandardMaterial color="#DCEEE3" />
          </mesh>
          <mesh position={[-3.1, -0.58, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2 + 0.06]} receiveShadow>
            <planeGeometry args={[18, 0.42]} />
            <meshStandardMaterial color="#DCEEE3" />
          </mesh>
          <mesh position={[3.3, -0.58, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2 - 0.04]} receiveShadow>
            <planeGeometry args={[18, 0.42]} />
            <meshStandardMaterial color="#DCEEE3" />
          </mesh>

          {/* Extruded Mint City Blocks */}
          {cityBlocks.map((b, idx) => (
            <RoundedBox3D
              key={idx}
              width={b.w}
              height={b.h}
              depth={b.d}
              radius={0.12}
              color="#E6F4EC"
              position={[b.x, -0.6 + b.h / 2, b.z]}
            />
          ))}

          {/* Rotating 3D Geofence Ring + Translucent Zone Disc */}
          <group position={[0, -0.54, 0]} scale={geofenceScale}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <circleGeometry args={[2.55, 48]} />
              <meshStandardMaterial
                color={TRUETYM_COLORS.emerald}
                transparent
                opacity={0.12}
              />
            </mesh>
            {/* Dashed 3D perimeter arcs */}
            <group rotation={[0, frame * 0.01, 0]}>
              {Array.from({ length: 18 }, (_, s) => {
                const a = (s / 18) * Math.PI * 2;
                return (
                  <mesh
                    key={s}
                    position={[Math.cos(a) * 2.55, 0.08, Math.sin(a) * 2.55]}
                    rotation={[0, -a, 0]}
                  >
                    <boxGeometry args={[0.1, 0.14, 0.48]} />
                    <meshStandardMaterial
                      color={TRUETYM_COLORS.emerald}
                      emissive={TRUETYM_COLORS.emerald}
                      emissiveIntensity={0.25}
                    />
                  </mesh>
                );
              })}
            </group>

            {/* HQ Site Beacon Pin at Center */}
            <group position={[0, 0.55, 0]}>
              <mesh position={[0, -0.25, 0]} castShadow>
                <cylinderGeometry args={[0.06, 0.06, 0.65, 12]} />
                <meshStandardMaterial color={TRUETYM_COLORS.forest} />
              </mesh>
              <mesh position={[0, 0.25, 0]} castShadow>
                <cylinderGeometry args={[0.45, 0.45, 0.16, 28]} />
                <meshStandardMaterial color={TRUETYM_COLORS.lime} />
              </mesh>
              <mesh position={[0, 0.25, 0]}>
                <cylinderGeometry args={[0.37, 0.37, 0.18, 28]} />
                <meshStandardMaterial color={TRUETYM_COLORS.forest} />
              </mesh>
              {smallLogoTex && (
                <mesh position={[0, 0.36, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[0.46, 0.46]} />
                  <meshBasicMaterial map={smallLogoTex} transparent />
                </mesh>
              )}
            </group>
            {/* HQ Geofence Pill */}
            <TexturedCard3D
              width={2.1}
              height={0.42}
              depth={0.08}
              radius={0.18}
              chassisColor={TRUETYM_COLORS.mintBorder}
              position={[0.38, 0.22, 0.62]}
              rotation={[-0.45, 0, 0]}
              pixelWidth={520}
              pixelHeight={110}
              deps={[]}
              draw={(ctx, w, h) => {
                ctx.fillStyle = "#FFFFFF";
                drawRoundedRect(ctx, 4, 4, w - 8, h - 8, 48);
                ctx.fill();
                ctx.fillStyle = TRUETYM_COLORS.forest;
                ctx.font = "800 38px Manrope, sans-serif";
                ctx.textAlign = "center";
                ctx.fillText("HQ Geofence · 150m", w / 2, h / 2 + 13);
              }}
            />
          </group>

          {/* 3 Inside Avatars turning green & checking in */}
          {[
            { pos: [-1.45, 0.02, -1.0] as const, prog: inside1, shirt: "#19A16F", hair: "#1C4E39" },
            { pos: [1.3, 0.02, -0.85] as const, prog: inside2, shirt: "#1C4E39", hair: "#2D3748" },
            { pos: [-0.95, 0.02, 1.25] as const, prog: inside3, shirt: "#22C58B", hair: "#1C4E39" },
          ].map((av, idx) => {
            const checked = av.prog > 0.5;
            return (
              <Avatar3D
                key={idx}
                position={av.pos}
                scale={av.prog * 0.92}
                shirtColor={av.shirt}
                hairColor={av.hair}
                status={checked ? "green" : "neutral"}
                showCheck={checked}
              />
            );
          })}

          {/* 1 Avatar OUTSIDE circle: approaches, turns amber, bounces back */}
          <group position={[bounceX, 0.02, 0.25]} scale={outsideEnter * 0.92}>
            <Avatar3D
              shirtColor="#64748B"
              hairColor="#334155"
              status={isOutsideAmber ? "amber" : "neutral"}
              showWarn={isOutsideAmber}
              rotation={[0, -0.5, 0]}
            />
            {isOutsideAmber && (
              <TexturedCard3D
                width={2.15}
                height={0.44}
                depth={0.07}
                radius={0.18}
                chassisColor={TRUETYM_COLORS.amberWarn}
                position={[0, 1.05, 0]}
                rotation={[-0.45, 0, 0]}
                pixelWidth={500}
                pixelHeight={108}
                deps={[]}
                draw={(ctx, w, h) => {
                  ctx.fillStyle = TRUETYM_COLORS.amberBg;
                  drawRoundedRect(ctx, 4, 4, w - 8, h - 8, 44);
                  ctx.fill();
                  ctx.fillStyle = "#92400E";
                  ctx.font = "800 38px Manrope, sans-serif";
                  ctx.textAlign = "center";
                  ctx.fillText("Outside geofence", w / 2, h / 2 + 13);
                }}
              />
            )}
          </group>
        </group>
      )}

      {/* Phase 1: 3D Phone UI (glides in & shrinks away on camera pullBack) */}
      {pullBack < 0.85 && (
        <group
          position={[
            0,
            interpolate(phoneEnter, [0, 1], [-2.5, 0.25]),
            interpolate(pullBack, [0, 1], [1.2, -1.5]),
          ]}
          rotation={[
            interpolate(pullBack, [0, 1], [-0.08, -0.4]),
            interpolate(phoneEnter, [0, 1], [0.45, -0.14]),
            0,
          ]}
          scale={interpolate(pullBack, [0, 1], [1, 0.22])}
        >
          {/* Phone Outer Chassis */}
          <RoundedBox3D
            width={2.1}
            height={3.75}
            depth={0.22}
            radius={0.28}
            color={TRUETYM_COLORS.forest}
          />
          {/* Phone Screen */}
          <TexturedCard3D
            width={1.9}
            height={3.52}
            depth={0.04}
            radius={0.22}
            chassisColor="#FFFFFF"
            position={[0, 0, 0.11]}
            pixelWidth={540}
            pixelHeight={1000}
            deps={[punchedIn]}
            draw={(ctx, w, h) => {
              ctx.fillStyle = "#FFFFFF";
              ctx.fillRect(0, 0, w, h);

              // Notch
              ctx.fillStyle = TRUETYM_COLORS.forest;
              drawRoundedRect(ctx, w / 2 - 80, 26, 160, 24, 12);
              ctx.fill();

              ctx.textAlign = "center";
              ctx.fillStyle = TRUETYM_COLORS.mutedInk;
              ctx.font = "700 28px Manrope, sans-serif";
              ctx.fillText("09:00 AM · HQ Site", w / 2, 130);

              ctx.fillStyle = TRUETYM_COLORS.forest;
              ctx.font = "800 44px Manrope, sans-serif";
              ctx.fillText(punchedIn ? "Checked In" : "Ready to Punch", w / 2, 192);

              // Bottom GPS pill
              ctx.fillStyle = TRUETYM_COLORS.mintBg;
              ctx.strokeStyle = TRUETYM_COLORS.mintBorder;
              ctx.lineWidth = 4;
              drawRoundedRect(ctx, 42, h - 135, w - 84, 78, 22);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = TRUETYM_COLORS.forest;
              ctx.font = "700 26px Manrope, sans-serif";
              ctx.fillText(
                punchedIn ? "✓ Verified inside GPS zone" : "● GPS location locked",
                w / 2,
                h - 86,
              );
            }}
          />

          {/* 3D Extruded Punch-In Cylinder Button */}
          <group position={[0, -0.05, 0.2]} scale={tapBounce}>
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.62, 0.62, 0.12, 36]} />
              <meshStandardMaterial
                color={punchedIn ? TRUETYM_COLORS.lime : "#A7F3D0"}
              />
            </mesh>
            <TexturedCard3D
              width={1.06}
              height={1.06}
              depth={0.08}
              radius={0.52}
              chassisColor={punchedIn ? TRUETYM_COLORS.forest : TRUETYM_COLORS.emerald}
              position={[0, 0, 0.06]}
              pixelWidth={320}
              pixelHeight={320}
              deps={[punchedIn]}
              draw={(ctx, w, h) => {
                ctx.fillStyle = punchedIn
                  ? TRUETYM_COLORS.forest
                  : TRUETYM_COLORS.emerald;
                ctx.fillRect(0, 0, w, h);
                if (punchedIn) {
                  ctx.strokeStyle = TRUETYM_COLORS.lime;
                  ctx.lineWidth = 24;
                  ctx.lineCap = "round";
                  ctx.lineJoin = "round";
                  ctx.beginPath();
                  ctx.moveTo(85, 165);
                  ctx.lineTo(138, 218);
                  ctx.lineTo(240, 105);
                  ctx.stroke();
                } else {
                  ctx.textAlign = "center";
                  ctx.fillStyle = "#FFFFFF";
                  ctx.font = "800 44px Manrope, sans-serif";
                  ctx.fillText("PUNCH IN", w / 2, h / 2 + 8);
                  ctx.fillStyle = "rgba(255,255,255,0.85)";
                  ctx.font = "600 24px Manrope, sans-serif";
                  ctx.fillText("Tap to verify", w / 2, h / 2 + 48);
                }
              }}
            />
          </group>

          {/* Expanding 3D Ripple Toruses */}
          {punchedIn && rippleProg < 0.99 && (
            <>
              <mesh
                position={[0, -0.05, 0.25]}
                scale={interpolate(rippleProg, [0, 1], [0.6, 1.85])}
              >
                <torusGeometry args={[0.7, 0.035, 14, 48]} />
                <meshStandardMaterial
                  color={TRUETYM_COLORS.emerald}
                  transparent
                  opacity={interpolate(rippleProg, [0, 1], [0.85, 0])}
                />
              </mesh>
              <mesh
                position={[0, -0.05, 0.32]}
                scale={interpolate(rippleProg, [0, 1], [0.6, 1.4])}
              >
                <torusGeometry args={[0.7, 0.025, 14, 48]} />
                <meshStandardMaterial
                  color={TRUETYM_COLORS.lime}
                  transparent
                  opacity={interpolate(rippleProg, [0, 1], [0.85, 0])}
                />
              </mesh>
            </>
          )}

          {/* Stylized 3D Finger Tap Indicator */}
          {frame >= 18 && frame <= 68 && (
            <group
              position={[
                interpolate(thumbMove, [0, 1], [1.45, 0.25]),
                interpolate(thumbMove, [0, 1], [-1.35, -0.22]),
                interpolate(frame, [32, 37, 43], [0.75, 0.38, 0.65], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              ]}
              rotation={[0.45, 0, 0.55]}
              scale={interpolate(frame, [18, 26, 56, 68], [0, 1, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}
            >
              <mesh castShadow>
                <capsuleGeometry args={[0.16, 0.55, 8, 16]} />
                <meshStandardMaterial color="#F5C6A5" roughness={0.5} />
              </mesh>
            </group>
          )}
        </group>
      )}
    </>
  );
};

const Scene3Attendance3DInner: React.FC = () => {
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
        <Scene3Attendance3DWorld />
      </ThreeCanvas>

      <SceneCaptionPill name="Scene 3 3D caption">
        Geofenced attendance · Biometric &amp; mobile punch-in
      </SceneCaptionPill>
    </div>
  );
};

export const Scene3Attendance3D = Interactive.create({
  Component: Scene3Attendance3DInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
