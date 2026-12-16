import { ThreeCanvas } from "@remotion/three";
import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { CameraRig } from "../../components3d/TrueTym3DPrimitives";
import { getEmotionMotion } from "../anim";
import { QT_BLUE_COLORS } from "../theme";
import type { Beat } from "../types";
import { DashboardGlass3D } from "./DashboardGlass3D";
import { RegisterStack3D } from "./RegisterStack3D";
import {
  NightLampDesk3D,
  PhonePlatform3D,
  ReportCardPrinter3D,
} from "./ResultsNight3D";
import {
  EnquiryDesk3D,
  SevenRegistersRain3D,
  ShieldAudit3D,
} from "./SevenRegistersRain3D";
import { WhiteBlueLightsRig } from "./WhiteBlueLightsRig";

const SCENES_WITH_3D = new Set([
  "nightLamp",
  "marksPrinter",
  "examSuitePhone",
  "sevenRegistersRain",
  "allInOneDashboard",
  "shieldAudit",
  "enquiryDesk",
  "followupPhone",
]);

export const Reel345_3DStage: React.FC<{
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

  let camPos: readonly [number, number, number] = [0, 0.2, 9.8];
  let lookAt: readonly [number, number, number] = [0, 0, 0];

  if (
    activeBeat.scene === "nightLamp" ||
    activeBeat.scene === "sevenRegistersRain" ||
    activeBeat.scene === "enquiryDesk"
  ) {
    const push = interpolate(localFrame, [0, 75], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 1, 0.36, 1),
    });
    const baseZ = activeBeat.scene === "sevenRegistersRain" ? 12.8 : 11.4;
    camPos = [
      0,
      interpolate(push, [0, 1], [1.9, 1.45]),
      interpolate(push, [0, 1], [baseZ, baseZ - 1.6]),
    ];
    lookAt = [0, -0.1, 0];
  } else if (
    activeBeat.scene === "marksPrinter" ||
    activeBeat.scene === "allInOneDashboard" ||
    activeBeat.scene === "followupPhone"
  ) {
    const dolly = interpolate(localFrame, [0, 200], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    camPos = [0, 0.1, interpolate(dolly, [0, 1], [11.2, 9.8])];
    lookAt = [0, 0.05, 0];
  } else if (activeBeat.scene === "examSuitePhone") {
    camPos = [0, 0.1, 10.6];
    lookAt = [0, 0.05, 0];
  } else if (activeBeat.scene === "shieldAudit") {
    camPos = [0, 0.15, 9.6];
    lookAt = [0, 0.1, 0];
  }

  const isDissolveBeat =
    activeBeat.scene === "marksPrinter" ||
    activeBeat.scene === "allInOneDashboard" ||
    activeBeat.scene === "followupPhone";

  const dissolveProgress = isDissolveBeat
    ? interpolate(localFrame, [0, 34], [0.02, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const phonePop = isDissolveBeat
    ? spring({
        frame: Math.max(0, localFrame - 10),
        fps,
        config: { damping: 14, mass: 0.55, stiffness: 155 },
      })
    : 1;

  const showPrinter = activeBeat.scene === "marksPrinter" && localFrame >= 188;
  const showGlassDash =
    activeBeat.scene === "allInOneDashboard" && localFrame >= 210;

  const isVisible3D = SCENES_WITH_3D.has(activeBeat.scene);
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

      {/* Reel 3 Beat 1: Late-night desk lamp + Marks Register */}
      {activeBeat.scene === "nightLamp" && (
        <NightLampDesk3D localFrame={localFrame} />
      )}

      {/* Reel 4 Beat 1: 7 Registers in Rain */}
      {activeBeat.scene === "sevenRegistersRain" && (
        <SevenRegistersRain3D localFrame={localFrame} />
      )}

      {/* Reel 5 Beat 1: Open Enquiry Book (10 rows, 0 calls) */}
      {activeBeat.scene === "enquiryDesk" && (
        <EnquiryDesk3D localFrame={localFrame} />
      )}

      {/* Solution Dissolve: Registers -> Royal Blue Particles */}
      {isDissolveBeat && dissolveProgress < 0.98 && (
        <RegisterStack3D
          localFrame={localFrame}
          dissolveProgress={dissolveProgress}
          position={[0, -0.4, 0]}
          particleColor={QT_BLUE_COLORS.brand}
          deskColor="#DCE7F7"
          blendingMode={THREE.NormalBlending}
        />
      )}

      {/* Reel 3 Beat 4: Marks Entry Phone -> Report Card Printer */}
      {activeBeat.scene === "marksPrinter" &&
        localFrame >= 10 &&
        !showPrinter && (
          <PhonePlatform3D
            mode="marksEntry"
            localFrame={localFrame}
            idleAmplitude={emotion.idleAmplitude}
            scale={interpolate(phonePop, [0, 1], [0.24, 0.62])}
          />
        )}
      {showPrinter && <ReportCardPrinter3D localFrame={localFrame - 188} />}

      {/* Reel 3 Beat 5: Parent Portal Result Phone */}
      {activeBeat.scene === "examSuitePhone" && (
        <PhonePlatform3D
          mode="parentPortal"
          localFrame={localFrame}
          idleAmplitude={emotion.idleAmplitude}
          scale={0.6}
        />
      )}

      {/* Reel 4 Beat 4: All-in-One Phone -> Glass Dashboard */}
      {activeBeat.scene === "allInOneDashboard" &&
        localFrame >= 10 &&
        !showGlassDash && (
          <PhonePlatform3D
            mode="allInOne"
            localFrame={localFrame}
            idleAmplitude={emotion.idleAmplitude}
            scale={interpolate(phonePop, [0, 1], [0.24, 0.62])}
          />
        )}
      {showGlassDash && <DashboardGlass3D localFrame={localFrame - 210} />}

      {/* Reel 4 Beat 5: Security Shield + Backup Halo */}
      {activeBeat.scene === "shieldAudit" && (
        <ShieldAudit3D localFrame={localFrame} />
      )}

      {/* Reel 5 Beat 4: Today's Follow-ups Phone */}
      {activeBeat.scene === "followupPhone" && localFrame >= 10 && (
        <PhonePlatform3D
          mode="followups"
          localFrame={localFrame}
          idleAmplitude={emotion.idleAmplitude}
          scale={interpolate(phonePop, [0, 1], [0.24, 0.62])}
        />
      )}
    </ThreeCanvas>
  );
};
