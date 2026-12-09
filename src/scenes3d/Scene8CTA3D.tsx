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
import {
  CameraRig,
  RoundedBox3D,
  StudioLights,
  TexturedCard3D,
  drawRoundedRect,
  useStaticTexture,
} from "../components3d/TrueTym3DPrimitives";
import { TRUETYM_COLORS } from "../theme";

const ORBIT_WORDS = ["Attendance", "Shifts", "Leave", "Payroll", "Insights"];

const Scene8CTA3DWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const smallLogoTex = useStaticTexture("truetym-logo-small.png");

  // Phase 1 (0..36): 3 insight tiles collapse into center
  const collapseProg = interpolate(frame, [0, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.55, 0, 0.25, 1),
  });

  // Phase 2 (26..112): 5 feature pills orbit in 3D depth around spinning TrueTym 3D Emblem
  const orbitAngleOffset = interpolate(frame, [26, 108], [0, Math.PI * 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.35, 0, 0.25, 1),
  });
  const orbitOpacity = interpolate(frame, [24, 38, 92, 112], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const orbitRadius = interpolate(frame, [24, 42, 94, 112], [1.9, 2.75, 2.75, 1.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const logoPop = spring({
    frame: frame - 20,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  const fullLogoReveal = spring({
    frame: frame - 98,
    fps,
    config: { damping: 16, stiffness: 125 },
  });

  // Subtle camera push during end lockup
  const camZ = interpolate(frame, [0, 110, 308], [8.5, 7.6, 7.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <color attach="background" args={[TRUETYM_COLORS.forest]} />
      <fog attach="fog" args={[TRUETYM_COLORS.forestDeep, 10, 22]} />
      <CameraRig position={[0, 0.15, camZ]} lookAt={[0, 0, 0]} fov={36} />
      <StudioLights dark />

      {/* Ambient floating 3D lime & emerald motes */}
      {Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2 + frame * 0.008;
        const r = 3.2 + (i % 3) * 1.1;
        const y = ((i % 5) - 2) * 0.9 + Math.sin(frame * 0.04 + i) * 0.25;
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, y, Math.sin(angle) * r - 2.5]}
            rotation={[frame * 0.02 + i, frame * 0.03, 0]}
          >
            <octahedronGeometry args={[0.075, 0]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? TRUETYM_COLORS.lime : TRUETYM_COLORS.emeraldLight}
              emissive={TRUETYM_COLORS.lime}
              emissiveIntensity={0.45}
              transparent
              opacity={0.55}
            />
          </mesh>
        );
      })}

      {/* Backlit 3D Lime Ring Halo behind end-card lockup */}
      <mesh
        position={[0, 0, -1.8]}
        rotation={[
          Math.sin(frame * 0.015) * 0.12,
          Math.cos(frame * 0.015) * 0.12,
          frame * 0.005,
        ]}
        scale={interpolate(fullLogoReveal, [0, 1], [0.6, 1.1])}
      >
        <torusGeometry args={[2.8, 0.035, 16, 72]} />
        <meshStandardMaterial
          color={TRUETYM_COLORS.lime}
          emissive={TRUETYM_COLORS.lime}
          emissiveIntensity={0.6}
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Phase 1 (0..36f): Collapsing 3 Insight Pedestals */}
      {collapseProg < 0.98 &&
        [
          { label: "Labour Cost", startX: -3.2, dark: false },
          { label: "Overtime", startX: 0, dark: false },
          { label: "142/150", startX: 3.2, dark: true },
        ].map((t, idx) => (
          <TexturedCard3D
            key={idx}
            width={1.95}
            height={2.35}
            depth={0.18}
            radius={0.2}
            chassisColor={TRUETYM_COLORS.lime}
            position={[interpolate(collapseProg, [0, 1], [t.startX, 0]), 0, 0.2]}
            rotation={[0, interpolate(collapseProg, [0, 1], [0, Math.PI * 0.5]), 0]}
            scale={interpolate(collapseProg, [0, 0.85, 1], [1, 0.4, 0.01])}
            opacity={interpolate(collapseProg, [0.7, 1], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
            pixelWidth={420}
            pixelHeight={500}
            deps={[]}
            draw={(ctx, w, h) => {
              ctx.fillStyle = t.dark ? TRUETYM_COLORS.forest : "#FFFFFF";
              drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 30);
              ctx.fill();
              ctx.fillStyle = t.dark ? "#FFFFFF" : TRUETYM_COLORS.forest;
              ctx.font = "800 44px Manrope, sans-serif";
              ctx.textAlign = "center";
              ctx.fillText(t.label, w / 2, h / 2 + 16);
            }}
          />
        ))}

      {/* Phase 2 (24..112f): 5 Feature Pills orbiting in true 3D depth */}
      {orbitOpacity > 0.01 &&
        ORBIT_WORDS.map((word, idx) => {
          const baseAngle =
            (idx / ORBIT_WORDS.length) * Math.PI * 2 - Math.PI / 2;
          const angle = baseAngle + orbitAngleOffset;
          const ox = Math.cos(angle) * orbitRadius;
          const oz = Math.sin(angle) * (orbitRadius * 0.55);
          const oy = Math.sin(angle) * 0.45;
          return (
            <TexturedCard3D
              key={word}
              width={1.45}
              height={0.44}
              depth={0.1}
              radius={0.2}
              chassisColor={TRUETYM_COLORS.lime}
              position={[ox, oy, oz]}
              opacity={orbitOpacity}
              pixelWidth={340}
              pixelHeight={104}
              deps={[]}
              draw={(ctx, w, h) => {
                ctx.fillStyle = "#245D44";
                drawRoundedRect(ctx, 4, 4, w - 8, h - 8, 46);
                ctx.fill();
                ctx.fillStyle = "#FFFFFF";
                ctx.font = "800 40px Manrope, sans-serif";
                ctx.textAlign = "center";
                ctx.fillText(word, w / 2, h / 2 + 14);
              }}
            />
          );
        })}

      {/* Center Rotating 3D Emblem Medallion during Orbit */}
      {fullLogoReveal < 0.85 && (
        <group
          rotation={[0, interpolate(frame, [20, 110], [-0.4, 0.5]), 0]}
          scale={
            interpolate(logoPop, [0, 1], [0.25, 1]) *
            interpolate(fullLogoReveal, [0, 0.85], [1, 0.01], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        >
          <RoundedBox3D
            width={1.38}
            height={1.38}
            depth={0.38}
            radius={0.66}
            color={TRUETYM_COLORS.lime}
          >
            <RoundedBox3D
              width={1.26}
              height={1.26}
              depth={0.42}
              radius={0.6}
              color={TRUETYM_COLORS.forestDeep}
            >
              {smallLogoTex && (
                <mesh position={[0, 0, 0.215]}>
                  <planeGeometry args={[0.78, 0.78]} />
                  <meshBasicMaterial map={smallLogoTex} transparent />
                </mesh>
              )}
            </RoundedBox3D>
          </RoundedBox3D>
        </group>
      )}
    </>
  );
};

const Scene8CTA3DInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const fullLogoReveal = spring({
    frame: frame - 98,
    fps,
    config: { damping: 16, stiffness: 125 },
  });
  const taglinePop = spring({
    frame: frame - 112,
    fps,
    config: { damping: 17, stiffness: 125 },
  });
  const ctaPop = spring({
    frame: frame - 126,
    fps,
    config: { damping: 15, stiffness: 140 },
  });
  const buttonPulse = 1 + Math.sin(Math.max(0, frame - 148) * 0.14) * 0.025;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: TRUETYM_COLORS.forest,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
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
        style={{ position: "absolute", inset: 0 }}
      >
        <Scene8CTA3DWorld />
      </ThreeCanvas>

      {/* Crisp End Card Lockup */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
          zIndex: 10,
        }}
      >
        <div
          style={{
            transform: `translateY(${interpolate(fullLogoReveal, [0, 1], [30, 0])}px) scale(${interpolate(fullLogoReveal, [0, 1], [0.82, 1])})`,
            opacity: interpolate(fullLogoReveal, [0, 0.35], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <Img
            src={staticFile("truetym-logo.png")}
            style={{ width: 640, height: 134, objectFit: "contain" }}
          />
        </div>

        <Interactive.Div
          name="End tagline 3D"
          style={{
            fontFamily: "Manrope",
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "#FFFFFF",
            textAlign: "center",
            translate: interpolate(
              frame,
              [112, 132],
              ["0px 28px", "0px 0px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 200 }),
              },
            ),
            opacity: interpolate(taglinePop, [0, 0.35], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          Every hour accounted for.
        </Interactive.Div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 28,
            marginTop: 12,
            transform: `translateY(${interpolate(ctaPop, [0, 1], [28, 0])}px) scale(${interpolate(ctaPop, [0, 1], [0.9, 1])})`,
            opacity: interpolate(ctaPop, [0, 0.35], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: "Manrope",
              fontSize: 42,
              fontWeight: 700,
              color: "rgba(255,255,255,0.92)",
              letterSpacing: "-0.01em",
            }}
          >
            truetym.com
          </span>

          <span
            style={{
              fontFamily: "Manrope",
              fontSize: 42,
              fontWeight: 800,
              color: TRUETYM_COLORS.lime,
            }}
          >
            ·
          </span>

          <div
            style={{
              backgroundColor: TRUETYM_COLORS.lime,
              color: TRUETYM_COLORS.forestDeep,
              fontFamily: "Manrope",
              fontSize: 36,
              fontWeight: 800,
              padding: "20px 48px",
              borderRadius: 9999,
              boxShadow: "0 18px 44px rgba(141, 227, 43, 0.32)",
              transform: `scale(${buttonPulse})`,
            }}
          >
            Start free
          </div>
        </div>
      </div>
    </div>
  );
};

export const Scene8CTA3D = Interactive.create({
  Component: Scene8CTA3DInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
