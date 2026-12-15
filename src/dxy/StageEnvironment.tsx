import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DXY, STAGE_Y } from "./theme";

const BEAMS = [
  { name: "Beam left", left: "27%", from: "-19deg", to: "-7deg", width: 460 },
  { name: "Beam centre", left: "50%", from: "4deg", to: "-3deg", width: 560 },
  { name: "Beam right", left: "73%", from: "19deg", to: "7deg", width: 460 },
] as const;

const PerspectiveFloor: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name="Floor perspective"
      style={{
        position: "absolute",
        left: "50%",
        top: STAGE_Y,
        width: 4200,
        height: 1500,
        translate: "-50% 0px",
        perspective: 820,
        perspectiveOrigin: "50% 0%",
        opacity: interpolate(frame, [0, 0.8 * fps], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      <Interactive.Div
        name="Floor grid"
        style={{
          width: "100%",
          height: "100%",
          transformOrigin: "50% 0%",
          rotate: "x 74deg",
          backgroundImage: `repeating-linear-gradient(to right, rgba(45,212,191,0.22) 0px, rgba(45,212,191,0.22) 2px, rgba(45,212,191,0) 2px, rgba(45,212,191,0) 150px), repeating-linear-gradient(to bottom, rgba(140,210,240,0.16) 0px, rgba(140,210,240,0.16) 2px, rgba(140,210,240,0) 2px, rgba(140,210,240,0) 150px)`,
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 34%, rgba(0,0,0,0) 70%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 34%, rgba(0,0,0,0) 70%)",
          backgroundPosition: interpolate(
            frame,
            [0, 6.5 * fps],
            ["0px 0px", "0px 300px"],
            { easing: Easing.bezier(0.33, 0, 0.67, 1) },
          ),
        }}
      />
    </Interactive.Div>
  );
};

const Beams: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      {BEAMS.map((beam, i) => (
        <Interactive.Div
          key={beam.name}
          name={beam.name}
          style={{
            position: "absolute",
            top: -300,
            left: beam.left,
            width: beam.width,
            height: 1340,
            translate: "-50% 0px",
            transformOrigin: "50% 0%",
            filter: "blur(34px)",
            mixBlendMode: "screen",
            pointerEvents: "none",
            rotate: interpolate(
              frame,
              [0.2 * fps, 6.5 * fps],
              [beam.from, beam.to],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.33, 0, 0.3, 1),
              },
            ),
            opacity: interpolate(
              frame,
              [0.1 * fps + i * 4, 0.1 * fps + i * 4 + 0.7 * fps],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              },
            ),
          }}
        >
          <Interactive.Div
            name="Beam cone"
            style={{
              width: "100%",
              height: "100%",
              background:
                "linear-gradient(to bottom, rgba(182,234,255,0.44) 0%, rgba(140,215,250,0.16) 44%, rgba(140,215,250,0) 84%)",
              clipPath: "polygon(44% 0%, 56% 0%, 100% 100%, 0% 100%)",
            }}
          />
        </Interactive.Div>
      ))}
    </>
  );
};

const Haze: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <Interactive.Div
        name="Haze drift A"
        style={{
          position: "absolute",
          left: "50%",
          top: STAGE_Y - 330,
          width: 1500,
          height: 420,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(140,215,250,0.11) 0%, rgba(140,215,250,0) 68%)",
          filter: "blur(44px)",
          mixBlendMode: "screen",
          pointerEvents: "none",
          translate: interpolate(
            frame,
            [0, 6.5 * fps],
            ["-62% 0px", "-38% -40px"],
            { easing: Easing.bezier(0.4, 0, 0.6, 1) },
          ),
        }}
      />
      <Interactive.Div
        name="Haze drift B"
        style={{
          position: "absolute",
          left: "50%",
          top: STAGE_Y - 190,
          width: 1180,
          height: 320,
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse at center, rgba(45,212,191,0.10) 0%, rgba(45,212,191,0) 68%)",
          filter: "blur(52px)",
          mixBlendMode: "screen",
          pointerEvents: "none",
          translate: interpolate(
            frame,
            [0, 6.5 * fps],
            ["-34% 0px", "-64% -24px"],
            { easing: Easing.bezier(0.4, 0, 0.6, 1) },
          ),
        }}
      />
    </>
  );
};

const LightPool: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      <Interactive.Div
        name="Floor pool"
        style={{
          position: "absolute",
          left: "50%",
          top: STAGE_Y - 120,
          width: 1680,
          height: 480,
          translate: "-50% 0px",
          borderRadius: "50%",
          background: `radial-gradient(ellipse at center, rgba(45,212,191,0.38) 0%, rgba(45,212,191,0.12) 42%, rgba(45,212,191,0) 72%)`,
          filter: "blur(34px)",
          mixBlendMode: "screen",
          pointerEvents: "none",
          opacity: interpolate(
            frame,
            [0.3 * fps, 0.9 * fps, 1.9 * fps, 2.4 * fps],
            [0, 0.55, 1, 0.82],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          ),
          scale: interpolate(frame, [0.3 * fps, 2.4 * fps], [0.72, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      />

      <Interactive.Div
        name="Stage edge"
        style={{
          position: "absolute",
          left: "50%",
          top: STAGE_Y - 2,
          height: 4,
          borderRadius: 9999,
          translate: "-50% 0px",
          background: `linear-gradient(90deg, rgba(45,212,191,0) 0%, ${DXY.cyanBright} 48%, ${DXY.cyan} 56%, rgba(45,212,191,0) 100%)`,
          boxShadow: "0 0 44px rgba(45,212,191,0.75)",
          pointerEvents: "none",
          width: interpolate(frame, [0.35 * fps, 1.5 * fps], [0, 1560], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      />
    </>
  );
};

/** Backdrop, haze, perspective floor, overhead beams and the stage edge. */
export const StageEnvironment: React.FC = () => {
  return (
    <AbsoluteFill>
      <Interactive.Div
        name="Backdrop"
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(118% 86% at 50% 12%, #16243A 0%, ${DXY.deep} 44%, ${DXY.void} 100%)`,
        }}
      />
      <Beams />
      <PerspectiveFloor />
      <Haze />
      <LightPool />
    </AbsoluteFill>
  );
};
