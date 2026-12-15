import React from "react";
import { QT_BLUE_COLORS } from "../theme";

export const WhiteBlueLightsRig: React.FC<{ readonly isSolution: boolean }> = ({
  isSolution,
}) => {
  return (
    <>
      <ambientLight intensity={isSolution ? 1.15 : 1.05} color="#FFFFFF" />
      <hemisphereLight
        args={[
          "#FFFFFF",
          isSolution ? "#DBEAFE" : "#CBD5E1",
          isSolution ? 0.95 : 0.8,
        ]}
      />
      <directionalLight
        position={[4.5, 6.0, 6.5]}
        intensity={isSolution ? 1.45 : 1.35}
        color="#FFFFFF"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight
        position={[-4.2, 2.8, 4.5]}
        intensity={isSolution ? 0.95 : 0.65}
        color={isSolution ? "#93C5FD" : "#CBD5E1"}
      />
      <directionalLight
        position={[0, 3.5, -5.0]}
        intensity={isSolution ? 1.35 : 0.75}
        color={QT_BLUE_COLORS.accentLight}
      />
    </>
  );
};
