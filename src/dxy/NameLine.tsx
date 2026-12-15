import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DXY, DXY_FONT, NAME_SIZE } from "./theme";

type Word = {
  readonly text: string;
  readonly weight: number;
  readonly fill: string;
  readonly letterSpacing: string;
};

const WORDS: readonly Word[] = [
  {
    text: "DXY",
    weight: 800,
    fill: "linear-gradient(176deg, #FFFFFF 0%, #FFFFFF 44%, #AECBDC 100%)",
    letterSpacing: "-0.035em",
  },
  {
    text: "Side",
    weight: 300,
    fill: `linear-gradient(176deg, ${DXY.cyanBright} 0%, ${DXY.cyan} 52%, ${DXY.lime} 100%)`,
    letterSpacing: "-0.01em",
  },
];

/** Frame at which the first letter starts climbing out of the stage floor. */
const RISE_START = 16;
/** Frames between consecutive letters. */
const RISE_STAGGER = 3.5;
/** Frames a single letter takes to settle. */
const RISE_SPAN = 26;

const letterStartFrames = (() => {
  const starts: number[] = [];
  let i = 0;
  for (const word of WORDS) {
    for (let c = 0; c < word.text.length; c++) {
      starts.push(RISE_START + i * RISE_STAGGER);
      i++;
    }
  }
  return starts;
})();

const Letter: React.FC<{
  readonly char: string;
  readonly index: number;
  readonly word: Word;
}> = ({ char, index, word }) => {
  const frame = useCurrentFrame();
  const start = letterStartFrames[index];

  return (
    <Interactive.Span
      name={`Letter ${char.toUpperCase()}`}
      style={{
        display: "inline-block",
        fontFamily: DXY_FONT,
        fontSize: NAME_SIZE,
        fontWeight: word.weight,
        lineHeight: 1.12,
        letterSpacing: word.letterSpacing,
        backgroundImage: word.fill,
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        color: "transparent",
        WebkitTextFillColor: "transparent",
        willChange: "translate, filter",
        translate: interpolate(
          frame,
          [start, start + RISE_SPAN],
          ["0px 132%", "0px 0%"],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          },
        ),
        filter: `blur(${interpolate(frame, [start, start + RISE_SPAN * 0.7], [14, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }).toFixed(2)}px)`,
        opacity: interpolate(frame, [start, start + 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      {char === " " ? " " : char}
    </Interactive.Span>
  );
};

/**
 * The name itself, clipped to the stage edge so the letters appear to climb out
 * of the floor. Rendered three times by the scene: as a bloom behind, as the
 * solid lockup, and flipped as the floor reflection.
 */
export const NameLine: React.FC<{ readonly sweep?: boolean }> = ({
  sweep = false,
}) => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  let cursor = 0;

  return (
    <Interactive.Div
      name="Name clip"
      style={{
        position: "relative",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: 56,
        overflow: "hidden",
        paddingLeft: 24,
        paddingRight: 24,
        whiteSpace: "nowrap",
      }}
    >
      {WORDS.map((word) => {
        const offset = cursor;
        cursor += word.text.length;
        return (
          <Interactive.Div
            key={word.text}
            name={`Word ${word.text}`}
            style={{ display: "flex" }}
          >
            {word.text.split("").map((char, c) => (
              <Letter
                key={`${word.text}-${c}`}
                char={char}
                index={offset + c}
                word={word}
              />
            ))}
          </Interactive.Div>
        );
      })}

      {sweep ? (
      <Interactive.Div
        name="Specular sweep"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "50%",
          width: 420,
          marginLeft: -210,
          background:
            "radial-gradient(ellipse 46% 48% at 50% 50%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.24) 44%, rgba(255,255,255,0) 74%)",
          filter: "blur(26px)",
          mixBlendMode: "screen",
          pointerEvents: "none",
          translate: interpolate(
            frame,
            [2.4 * fps, 4.1 * fps],
            ["-760px 0px", "760px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.45, 0, 0.55, 1),
            },
          ),
          opacity: interpolate(
            frame,
            [2.4 * fps, 2.7 * fps, 3.8 * fps, 4.1 * fps],
            [0, 1, 1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          ),
        }}
      />
      ) : null}
    </Interactive.Div>
  );
};
