import React, { useEffect, useMemo } from "react";
import { Easing, interpolate, random, spring, useVideoConfig } from "remotion";
import * as THREE from "three";
import { RoundedBox3D } from "../../components3d/TrueTym3DPrimitives";
import { QT_COLORS } from "../theme";

const REGISTER_COUNT = 7;
const PARTICLE_COUNT = 1600;

const REGISTER_COLORS = [
  "#6B2D26",
  "#2F4538",
  "#4A3728",
  "#2B3A4A",
  "#5D2E36",
  "#3B3F46",
  "#7B3E26",
];

export const RegisterStack3D: React.FC<{
  readonly localFrame: number;
  readonly dissolveProgress: number; // 0 = solid stack, 0..1 = disintegrates into particles
  readonly position?: readonly [number, number, number];
  readonly particleColor?: string;
  readonly deskColor?: string;
  readonly blendingMode?: THREE.Blending;
}> = ({
  localFrame,
  dissolveProgress,
  position = [0, -0.35, 0],
  particleColor = QT_COLORS.brand,
  deskColor = "#4A3222",
  blendingMode = THREE.AdditiveBlending,
}) => {
  const { fps } = useVideoConfig();

  // Deterministic dust puffs for problem state
  const dustGeo = useMemo(() => {
    const positions = new Float32Array(240 * 3);
    for (let i = 0; i < 240; i++) {
      positions[i * 3] = (random(`dust-x-${i}`) - 0.5) * 4.2;
      positions[i * 3 + 1] = random(`dust-y-${i}`) * 2.2 - 0.6;
      positions[i * 3 + 2] = (random(`dust-z-${i}`) - 0.5) * 3.6;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  // Deterministic amber dissolve particles (funneling upward into phone center)
  const dissolveSeeds = useMemo(() => {
    const arr: {
      x0: number;
      y0: number;
      z0: number;
      swirl: number;
      speed: number;
    }[] = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const layer = i % REGISTER_COUNT;
      arr.push({
        x0: (random(`p-x-${i}`) - 0.5) * 2.5,
        y0: -0.75 + layer * 0.22 + (random(`p-y-${i}`) - 0.5) * 0.14,
        z0: (random(`p-z-${i}`) - 0.5) * 3.1,
        swirl: (random(`p-sw-${i}`) - 0.5) * Math.PI * 3.2,
        speed: 0.7 + random(`p-sp-${i}`) * 0.6,
      });
    }
    return arr;
  }, []);

  const particlePositions = useMemo(() => new Float32Array(PARTICLE_COUNT * 3), []);

  const dissolveGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    return geo;
  }, [particlePositions]);

  useEffect(() => {
    return () => {
      dustGeo.dispose();
      dissolveGeo.dispose();
    };
  }, [dustGeo, dissolveGeo]);

  if (dissolveProgress > 0.001) {
    const attr = dissolveGeo.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const s = dissolveSeeds[i];
      const t = Math.min(1, Math.max(0, dissolveProgress * s.speed));
      const eased = Easing.bezier(0.22, 1, 0.36, 1)(t);
      const angle = s.swirl * eased;
      const radiusScale = 1 - eased * 0.88;
      const rx = (s.x0 * Math.cos(angle) - s.z0 * Math.sin(angle)) * radiusScale;
      const rz = (s.x0 * Math.sin(angle) + s.z0 * Math.cos(angle)) * radiusScale;
      const ry = interpolate(eased, [0, 0.45, 1], [s.y0, s.y0 + 1.3, 0.15]);

      attr.setXYZ(i, rx, ry, rz);
    }
    attr.needsUpdate = true;
  }

  const stackScale = interpolate(dissolveProgress, [0, 0.42], [1, 0.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stackOpacity = interpolate(dissolveProgress, [0, 0.36], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle idle wobble so frame 0 looks crisp and weighty
  const stackRotY = -0.34 + Math.sin(localFrame * 0.03) * 0.03;

  return (
    <group position={position}>
      {/* Warm wooden desk slab */}
      {stackOpacity > 0.02 && (
        <RoundedBox3D
          width={5.8}
          height={0.22}
          depth={5.2}
          radius={0.08}
          bevelSize={0.015}
          color={deskColor}
          roughness={0.85}
          metalness={0.04}
          position={[0, -1.05, 0]}
          opacity={stackOpacity}
        />
      )}

      {/* 7 Stacked Paper Registers */}
      {stackOpacity > 0.01 && (
        <group rotation={[0.08, stackRotY, 0]} scale={stackScale}>
          {Array.from({ length: REGISTER_COUNT }).map((_, idx) => {
            // Keep bottom 5 visible at frame 0 for instant thumbnail impact,
            // then top 2 settle cleanly into place without entering from offscreen top.
            const isPreLoaded = idx < 5;
            const dropStart = (idx - 5) * 5;
            const dropSpring = isPreLoaded
              ? 1
              : spring({
                  frame: Math.max(0, localFrame - dropStart),
                  fps,
                  config: { damping: 14, mass: 0.65, stiffness: 165 },
                });

            const targetY = -0.78 + idx * 0.21;
            const y = isPreLoaded
              ? targetY
              : interpolate(dropSpring, [0, 1], [targetY + 0.85, targetY]);
            const yawJitter = (random(`reg-rot-${idx}`) - 0.5) * 0.18;
            const xOffset = (random(`reg-x-${idx}`) - 0.5) * 0.22;
            const zOffset = (random(`reg-z-${idx}`) - 0.5) * 0.18;
            const coverColor = REGISTER_COLORS[idx % REGISTER_COLORS.length];

            return (
              <group
                key={idx}
                position={[xOffset, y, zOffset]}
                rotation={[0, yawJitter, 0]}
              >
                {/* Paper pages core */}
                <RoundedBox3D
                  width={2.52}
                  height={0.14}
                  depth={3.32}
                  radius={0.04}
                  bevelSize={0.008}
                  color={QT_COLORS.paperBeige}
                  roughness={0.92}
                  metalness={0.0}
                  opacity={stackOpacity}
                />
                {/* Top/bottom hard cover */}
                <RoundedBox3D
                  width={2.6}
                  height={0.032}
                  depth={3.4}
                  radius={0.04}
                  bevelSize={0.006}
                  color={coverColor}
                  roughness={0.78}
                  position={[0, 0.08, 0]}
                  opacity={stackOpacity}
                />
                {/* Dark cloth spine strip */}
                <RoundedBox3D
                  width={0.22}
                  height={0.185}
                  depth={3.42}
                  radius={0.03}
                  bevelSize={0.006}
                  color="#1E1916"
                  roughness={0.88}
                  position={[-1.22, 0.01, 0]}
                  opacity={stackOpacity}
                />
                {/* Red/paper label sticker on top register */}
                {idx === REGISTER_COUNT - 1 && (
                  <RoundedBox3D
                    width={1.15}
                    height={0.012}
                    depth={0.62}
                    radius={0.02}
                    bevelSize={0.002}
                    color={QT_COLORS.paper}
                    position={[0.1, 0.102, 0.1]}
                    opacity={stackOpacity}
                  />
                )}
              </group>
            );
          })}
        </group>
      )}

      {/* Floating dust specks in problem state */}
      {dissolveProgress <= 0.05 && (
        <points
          geometry={dustGeo}
          position={[0, Math.sin(localFrame * 0.04) * 0.08, 0]}
          rotation={[0, localFrame * 0.004, 0]}
        >
          <pointsMaterial
            color="#EADBC0"
            size={0.032}
            transparent
            opacity={0.45 * (1 - dissolveProgress * 20)}
            sizeAttenuation
          />
        </points>
      )}

      {/* Disintegration Points funneling into the Phone */}
      {dissolveProgress > 0.001 && dissolveProgress < 0.99 && (
        <points geometry={dissolveGeo}>
          <pointsMaterial
            color={particleColor}
            size={0.075}
            transparent
            opacity={interpolate(dissolveProgress, [0, 0.15, 0.8, 1], [0.4, 1, 0.9, 0])}
            sizeAttenuation
            blending={blendingMode}
            depthWrite={false}
          />
        </points>
      )}
    </group>
  );
};
