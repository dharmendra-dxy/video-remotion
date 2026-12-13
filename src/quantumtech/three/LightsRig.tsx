import React from "react";
import { QT_COLORS } from "../theme";

export const LightsRig: React.FC<{
  readonly isSolution: boolean;
}> = ({ isSolution }) => {
  if (!isSolution) {
    return (
      <>
        <ambientLight intensity={1.05} color="#FFF8EC" />
        <hemisphereLight args={["#FFFDF7", "#6B533B", 0.85]} />
        <directionalLight
          position={[4.5, 6.5, 6.5]}
          intensity={1.75}
          color="#FFF3DB"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight
          position={[-4, 3, 4]}
          intensity={0.75}
          color="#E5D5BA"
        />
      </>
    );
  }

  return (
    <>
      <ambientLight intensity={0.35} color="#D8E6F2" />
      <hemisphereLight args={["#1A2738", "#02050A", 0.45]} />
      {/* Soft amber key light at ~35 deg */}
      <directionalLight
        position={[4.2, 5.2, 6.0]}
        intensity={1.85}
        color={QT_COLORS.brand}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      {/* Crisp white front fill so phone screen/details pop */}
      <directionalLight
        position={[-2.5, 2.0, 5.5]}
        intensity={0.9}
        color="#FFFFFF"
      />
      {/* Cyan rim light from behind for separation */}
      <directionalLight
        position={[-4.5, 3.0, -5.0]}
        intensity={1.6}
        color={QT_COLORS.accent}
      />
      <pointLight
        position={[0, -1.8, 2.6]}
        intensity={1.1}
        color={QT_COLORS.brand}
        distance={7}
      />
    </>
  );
};
