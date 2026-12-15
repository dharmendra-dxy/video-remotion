import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { RoundedBox3D } from "../../components3d/TrueTym3DPrimitives";

const PANELS = [
  { x: -1.65, y: 1.35, z: -1.4, w: 1.9, h: 1.1, speed: 0.025, color: "#DBEAFE" },
  { x: 1.75, y: 1.1, z: -0.9, w: 1.7, h: 1.0, speed: -0.03, color: "#BAE6FD" },
  { x: -1.55, y: -1.3, z: -0.6, w: 1.8, h: 1.05, speed: -0.022, color: "#BFDBFE" },
  { x: 1.65, y: -1.2, z: -1.2, w: 2.0, h: 1.15, speed: 0.028, color: "#93C5FD" },
  { x: 0.05, y: 0.1, z: -1.8, w: 2.6, h: 1.5, speed: 0.018, color: "#DBEAFE" },
] as const;

/**
 * Beat 6 (0:33 - 0:38): Parallaxing frosted blue-white 3D glass panels
 * creating clean spatial depth behind the 2D Ledger / Salary dashboard cards.
 */
export const DashboardGlass3D: React.FC<{
  readonly localFrame: number; // 0..150
}> = ({ localFrame }) => {
  const { fps } = useVideoConfig();

  return (
    <group>
      {PANELS.map((p, idx) => {
        const enter = spring({
          frame: Math.max(0, localFrame - idx * 3),
          fps,
          config: { damping: 18, mass: 0.6, stiffness: 120 },
        });
        const floatY = Math.sin(localFrame * p.speed + idx) * 0.12;
        const rotY = Math.sin(localFrame * 0.02 + idx) * 0.08;

        return (
          <RoundedBox3D
            key={idx}
            width={p.w}
            height={p.h}
            depth={0.05}
            radius={0.14}
            bevelSize={0.008}
            color={p.color}
            emissive="#60A5FA"
            emissiveIntensity={0.24}
            roughness={0.25}
            metalness={0.02}
            opacity={0.78}
            position={[p.x, p.y + floatY, p.z]}
            rotation={[0.04, rotY, 0]}
            scale={interpolate(enter, [0, 1], [0.75, 1])}
          />
        );
      })}
    </group>
  );
};
