import { ThreeCanvas } from "@remotion/three";
import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CameraRig } from "../../components3d/TrueTym3DPrimitives";
import { getEmotionMotion } from "../anim";
import { QT_COLORS } from "../theme";
import type { Beat } from "../types";
import { LightsRig } from "./LightsRig";
import { Phone3D } from "./Phone3D";
import { RegisterStack3D } from "./RegisterStack3D";
import { SmartCardTap3D } from "./SmartCardTap3D";

export const Reel3DStage: React.FC<{
  readonly beats: readonly Beat[];
}> = ({ beats }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const currentSec = frame / fps;

  const activeBeat =
    beats.find((b) => currentSec >= b.startSec && currentSec < b.endSec) ??
    beats[beats.length - 1];

  const beatStartFrame = Math.round(activeBeat.startSec * fps);
  const localFrame = Math.max(0, frame - beatStartFrame);
  const emotion = getEmotionMotion(activeBeat.emotion);

  // Camera framing per beat
  let camPos: readonly [number, number, number] = [0, 0.1, 7.2];
  let lookAt: readonly [number, number, number] = [0, 0, 0];

  if (activeBeat.scene === "registerStack") {
    const push = interpolate(localFrame, [0, 90], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
    camPos = [0, interpolate(push, [0, 1], [2.4, 1.85]), interpolate(push, [0, 1], [10.4, 8.2])];
    lookAt = [0, -0.1, 0];
  } else if (activeBeat.scene === "phoneTap") {
    const dolly = interpolate(localFrame, [0, 180], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
    camPos = [
      interpolate(dolly, [0, 1], [0.25, 0]),
      interpolate(dolly, [0, 1], [0.25, 0]),
      interpolate(dolly, [0, 1], [10.8, 9.8]),
    ];
    lookAt = [0, 0.05, 0];
  } else if (activeBeat.scene === "featureOrbit") {
    camPos = [0, 0.05, 10.2];
    lookAt = [0, 0.05, 0];
  } else if (activeBeat.scene === "trustLine") {
    const breathe = interpolate(localFrame, [0, 150], [9.8, 9.3], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    camPos = [0, 0.05, breathe];
    lookAt = [0, 0.05, 0];
  }

  // Beat 4 dissolve progress (registers -> amber points -> phone)
  const dissolveProgress =
    activeBeat.scene === "phoneTap"
      ? interpolate(localFrame, [0, 34], [0.02, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const phonePop =
    activeBeat.scene === "phoneTap"
      ? spring({
          frame: Math.max(0, localFrame - 12),
          fps,
          config: { damping: 14, mass: 0.55, stiffness: 155 },
        })
      : 1;

  const phoneScale =
    activeBeat.scene === "phoneTap"
      ? interpolate(phonePop, [0, 1], [0.22, 0.72])
      : activeBeat.scene === "trustLine"
        ? 0.74
        : 0.68;

  const phoneRotY =
    activeBeat.scene === "phoneTap"
      ? interpolate(phonePop, [0, 1], [-1.3, -0.14])
      : activeBeat.scene === "featureOrbit"
        ? -0.22
        : 0.08;

  const showSmartCard =
    activeBeat.scene === "featureOrbit" && localFrame >= 158;

  const isVisible3D =
    activeBeat.scene === "registerStack" ||
    activeBeat.scene === "phoneTap" ||
    activeBeat.scene === "featureOrbit" ||
    activeBeat.scene === "trustLine";

  const bgColor = activeBeat.isSolution ? QT_COLORS.bg : "#1C1712";

  return (
    <ThreeCanvas
      linear
      width={width}
      height={height}
      style={{
        position: "absolute",
        inset: 0,
        opacity: isVisible3D ? 1 : 0,
      }}
    >
      <color attach="background" args={[bgColor]} />
      <CameraRig position={camPos} lookAt={lookAt} fov={34} />
      <LightsRig isSolution={activeBeat.isSolution} />

      {/* Beat 1: Dusty 7-Register Stack */}
      {activeBeat.scene === "registerStack" && (
        <RegisterStack3D localFrame={localFrame} dissolveProgress={0} />
      )}

      {/* Beat 4 Pivot: Register Stack dissolves into amber particles into Phone */}
      {activeBeat.scene === "phoneTap" && dissolveProgress < 0.98 && (
        <RegisterStack3D
          localFrame={localFrame}
          dissolveProgress={dissolveProgress}
          position={[0, -0.4, 0]}
        />
      )}

      {/* Beat 4: Phone Hero with Tap Ripple */}
      {activeBeat.scene === "phoneTap" && localFrame >= 10 && (
        <Phone3D
          mode="attendanceTap"
          localFrame={localFrame}
          idleAmplitude={emotion.idleAmplitude}
          tapAtFrame={60}
          position={[0, 0.1, 0]}
          rotation={[0.04, phoneRotY, 0]}
          scale={phoneScale}
        />
      )}

      {/* Beat 5 (first half): Phone showing live multi-status board */}
      {activeBeat.scene === "featureOrbit" && !showSmartCard && (
        <Phone3D
          mode="statusBoard"
          localFrame={localFrame}
          idleAmplitude={emotion.idleAmplitude}
          position={[0, 0.1, 0]}
          rotation={[0.03, phoneRotY, 0]}
          scale={phoneScale}
        />
      )}

      {/* Beat 5 (second half): RFID Smart Card tapping gate reader */}
      {showSmartCard && (
        <SmartCardTap3D
          localFrame={localFrame - 158}
          position={[0, -0.05, 0]}
          scale={0.85}
        />
      )}

      {/* Beat 6: Simple Hindi interface close-up with 3D background bokeh spheres */}
      {activeBeat.scene === "trustLine" && (
        <>
          {[
            { x: -2.2, y: 1.4, z: -2.6, r: 0.65, c: QT_COLORS.brand, s: 0.03 },
            { x: 2.3, y: 0.9, z: -3.0, r: 0.78, c: QT_COLORS.accent, s: -0.025 },
            { x: -1.9, y: -1.4, z: -2.4, r: 0.55, c: QT_COLORS.ok, s: 0.035 },
            { x: 2.1, y: -1.6, z: -2.8, r: 0.68, c: QT_COLORS.brand, s: -0.03 },
          ].map((b, i) => (
            <mesh
              key={i}
              position={[
                b.x + Math.sin(localFrame * b.s) * 0.25,
                b.y + Math.cos(localFrame * b.s) * 0.2,
                b.z,
              ]}
            >
              <sphereGeometry args={[b.r, 24, 24]} />
              <meshBasicMaterial color={b.c} transparent opacity={0.18} />
            </mesh>
          ))}
          <Phone3D
            mode="hindiSimple"
            localFrame={localFrame}
            idleAmplitude={emotion.idleAmplitude}
            position={[0, 0.1, 0]}
            rotation={[0.02, 0.08, 0]}
            scale={phoneScale}
          />
        </>
      )}
    </ThreeCanvas>
  );
};
