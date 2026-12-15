import { ThreeCanvas } from "@remotion/three";
import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { CameraRig } from "../../components3d/TrueTym3DPrimitives";
import { getEmotionMotion } from "../anim";
import { QT_BLUE_COLORS } from "../theme";
import type { Beat } from "../types";
import { CalendarFees3D } from "./CalendarFees3D";
import { DashboardGlass3D } from "./DashboardGlass3D";
import { PhoneFees3D } from "./PhoneFees3D";
import { QrMoneyFlow3D } from "./QrMoneyFlow3D";
import { RegisterStack3D } from "./RegisterStack3D";

const WhiteBlueLightsRig: React.FC<{ readonly isSolution: boolean }> = ({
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
      {/* Primary soft studio key light */}
      <directionalLight
        position={[4.5, 6.0, 6.5]}
        intensity={isSolution ? 1.45 : 1.35}
        color="#FFFFFF"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      {/* Cool Royal Blue accent fill */}
      <directionalLight
        position={[-4.2, 2.8, 4.5]}
        intensity={isSolution ? 0.95 : 0.65}
        color={isSolution ? "#93C5FD" : "#CBD5E1"}
      />
      {/* Crisp sky-blue rim light from behind */}
      <directionalLight
        position={[0, 3.5, -5.0]}
        intensity={isSolution ? 1.35 : 0.75}
        color={QT_BLUE_COLORS.accentLight}
      />
    </>
  );
};

export const Reel02_3DStage: React.FC<{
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

  // Camera framing per 3D beat
  let camPos: readonly [number, number, number] = [0, 0.1, 8.2];
  let lookAt: readonly [number, number, number] = [0, 0, 0];

  if (activeBeat.scene === "calendarFees") {
    // Sharp 0.5s push-in matching "तीखा, सीधा" emotion
    const push = interpolate(localFrame, [0, 18], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
    camPos = [
      0,
      interpolate(push, [0, 1], [1.65, 1.25]),
      interpolate(push, [0, 1], [11.6, 10.2]),
    ];
    lookAt = [0, -0.05, 0];
  } else if (activeBeat.scene === "feesPhone") {
    const dolly = interpolate(localFrame, [0, 200], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
    camPos = [
      interpolate(dolly, [0, 1], [0.2, -0.08]),
      interpolate(dolly, [0, 1], [0.15, -0.04]),
      interpolate(dolly, [0, 1], [11.4, 10.4]),
    ];
    lookAt = [0.12, 0.08, 0];
  } else if (activeBeat.scene === "qrDirectFlow") {
    // Hold steady & authoritative for trust line, framing both QR & Bank cards cleanly
    camPos = [0, 0.14, 10.8];
    lookAt = [0, -0.1, 0];
  } else if (activeBeat.scene === "feesDashboard") {
    const dolly = interpolate(localFrame, [0, 150], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    camPos = [0, 0.05, interpolate(dolly, [0, 1], [9.0, 6.8])];
    lookAt = [0, 0, 0];
  }

  // Beat 4 signature dissolve: messy registers -> blue particles -> 3D phone
  const dissolveProgress =
    activeBeat.scene === "feesPhone"
      ? interpolate(localFrame, [0, 32], [0.02, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const phonePop =
    activeBeat.scene === "feesPhone"
      ? spring({
          frame: Math.max(0, localFrame - 10),
          fps,
          config: { damping: 14, mass: 0.55, stiffness: 155 },
        })
      : 1;

  const phoneScale =
    activeBeat.scene === "feesPhone"
      ? interpolate(phonePop, [0, 1], [0.22, 0.62])
      : 0.62;

  const phoneRotY =
    activeBeat.scene === "feesPhone"
      ? interpolate(phonePop, [0, 1], [-1.25, -0.14])
      : -0.14;

  const isVisible3D =
    activeBeat.scene === "calendarFees" ||
    activeBeat.scene === "feesPhone" ||
    activeBeat.scene === "qrDirectFlow" ||
    activeBeat.scene === "feesDashboard";

  const bgColor = activeBeat.isSolution
    ? QT_BLUE_COLORS.bgSoftBlue
    : QT_BLUE_COLORS.bgProblem;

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
      <WhiteBlueLightsRig isSolution={activeBeat.isSolution} />

      {/* Beat 1: Calendar "10" page tear + Fees Register */}
      {activeBeat.scene === "calendarFees" && (
        <CalendarFees3D localFrame={localFrame} />
      )}

      {/* Beat 4 Pivot: Registers dissolve into Royal Blue particles into Phone */}
      {activeBeat.scene === "feesPhone" && dissolveProgress < 0.98 && (
        <RegisterStack3D
          localFrame={localFrame}
          dissolveProgress={dissolveProgress}
          position={[0, -0.4, 0]}
          particleColor={QT_BLUE_COLORS.brand}
          deskColor="#DCE7F7"
          blendingMode={THREE.NormalBlending}
        />
      )}

      {/* Beat 4: White & Blue Phone Hero with auto-printing 3D receipt */}
      {activeBeat.scene === "feesPhone" && localFrame >= 10 && (
        <PhoneFees3D
          localFrame={localFrame}
          idleAmplitude={emotion.idleAmplitude}
          position={[-0.14, 0.16, 0]}
          rotation={[0.04, phoneRotY, 0]}
          scale={phoneScale}
        />
      )}

      {/* Beat 5: Direct UPI QR -> School Bank Account flow, middleman X vanished */}
      {activeBeat.scene === "qrDirectFlow" && (
        <QrMoneyFlow3D localFrame={localFrame} />
      )}

      {/* Beat 6: Parallaxing 3D glass panels behind 2D stat cards */}
      {activeBeat.scene === "feesDashboard" && (
        <DashboardGlass3D localFrame={localFrame} />
      )}
    </ThreeCanvas>
  );
};
