import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { NameLine } from "./NameLine";
import { Sparks } from "./Sparks";
import { StageEnvironment } from "./StageEnvironment";
import { DXY, STAGE_Y } from "./theme";

const REFLECTION_FADE =
  "linear-gradient(to bottom, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.16) 36%, rgba(0,0,0,0) 72%)";

const CameraRig: React.FC<{ readonly children: React.ReactNode }> = ({
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <Interactive.Div
      name="Camera rig"
      style={{
        position: "absolute",
        inset: 0,
        transformOrigin: "50% 62%",
        scale: interpolate(frame, [0, durationInFrames], [1.02, 1.09], {
          easing: Easing.bezier(0.25, 0, 0.2, 1),
          output: "perceptual-scale",
        }),
        opacity: interpolate(
          frame,
          [0, 0.25 * fps, durationInFrames - 11, durationInFrames - 1],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
      }}
    >
      {children}
    </Interactive.Div>
  );
};

const ImpactFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name="Impact flash"
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(60% 42% at 50% ${(STAGE_Y / 1080) * 100}%, rgba(214,255,246,0.85) 0%, rgba(45,212,191,0.28) 38%, rgba(45,212,191,0) 70%)`,
        mixBlendMode: "screen",
        pointerEvents: "none",
        opacity: interpolate(
          frame,
          [0.5 * fps, 0.62 * fps, 1.1 * fps, 1.8 * fps],
          [0, 0.55, 0.18, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        ),
      }}
    />
  );
};

export const DxySideStage: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: DXY.void, overflow: "hidden" }}>
      <CameraRig>
        <StageEnvironment />

        <Interactive.Div
          name="Name bloom"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 1080 - STAGE_Y,
            display: "flex",
            justifyContent: "center",
            filter: "blur(38px)",
            opacity: 0.75,
            mixBlendMode: "screen",
            pointerEvents: "none",
          }}
        >
          <NameLine />
        </Interactive.Div>

        <Interactive.Div
          name="Name reflection"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: STAGE_Y + 6,
            display: "flex",
            justifyContent: "center",
            maskImage: REFLECTION_FADE,
            WebkitMaskImage: REFLECTION_FADE,
            pointerEvents: "none",
          }}
        >
          <Interactive.Div
            name="Reflection flip"
            style={{ scale: "1 -1", filter: "blur(3px)" }}
          >
            <NameLine />
          </Interactive.Div>
        </Interactive.Div>

        <Interactive.Div
          name="Name lockup"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 1080 - STAGE_Y,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <NameLine sweep />
        </Interactive.Div>

        <Sparks />
        <ImpactFlash />

        <Interactive.Div
          name="Vignette"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(72% 62% at 50% 48%, rgba(0,0,0,0) 44%, rgba(0,0,0,0.52) 78%, rgba(0,0,0,0.86) 100%)",
            pointerEvents: "none",
          }}
        />
      </CameraRig>
    </AbsoluteFill>
  );
};
