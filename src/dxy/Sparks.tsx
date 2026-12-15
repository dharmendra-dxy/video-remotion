import {
  Easing,
  Interactive,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DXY, STAGE_Y } from "./theme";

const COUNT = 26;

/**
 * Embers kicked up along the stage edge as the letters land, so the landing
 * reads as an impact rather than a stop.
 */
export const Sparks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <>
      {new Array(COUNT).fill(true).map((_, i) => {
        const seed = `dxy-spark-${i}`;
        const birth = 0.65 * fps + random(`${seed}-b`) * 1.5 * fps;
        const life = 1.1 * fps + random(`${seed}-l`) * 1.2 * fps;
        const x = (random(`${seed}-x`) - 0.5) * 1380;
        const drift = (random(`${seed}-d`) - 0.5) * 150;
        const lift = 130 + random(`${seed}-u`) * 300;
        const size = 3 + random(`${seed}-s`) * 5;

        return (
          <Interactive.Div
            key={seed}
            name={`Spark ${i + 1}`}
            style={{
              position: "absolute",
              left: "50%",
              top: STAGE_Y - 4,
              width: size,
              height: size,
              borderRadius: 9999,
              background: i % 4 === 0 ? DXY.lime : DXY.cyanBright,
              boxShadow: `0 0 ${size * 4}px rgba(127,243,214,0.9)`,
              pointerEvents: "none",
              translate: interpolate(
                frame,
                [birth, birth + life],
                [`${x}px 0px`, `${x + drift}px ${-lift}px`],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.1, 0.8, 0.3, 1),
                },
              ),
              opacity: interpolate(
                frame,
                [birth, birth + 4, birth + life * 0.55, birth + life],
                [0, 1, 0.7, 0],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
              ),
            }}
          />
        );
      })}
    </>
  );
};
