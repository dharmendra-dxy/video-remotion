import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { DXY, DXY_FONT } from "./theme";

/** Frame the wordmark starts sliding out from behind the mark. */
const REVEAL_START = 30;
const REVEAL_END = 56;

/**
 * "DXY Side" set as a lockup. The box grows from zero width, so the whole
 * lockup re-centres itself as the word slides out from behind the mark.
 */
export const LogoWordmark: React.FC<{
  readonly fontSize: number;
  readonly stacked: boolean;
}> = ({ fontSize, stacked }) => {
  const frame = useCurrentFrame();

  return (
    <Interactive.Div
      name="Wordmark reveal"
      style={{
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: stacked ? "center" : "flex-start",
        whiteSpace: "nowrap",
        paddingTop: fontSize * 0.2,
        paddingBottom: fontSize * 0.2,
        maxWidth: interpolate(frame, [REVEAL_START, REVEAL_END], [0, 700], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        marginLeft: stacked
          ? 0
          : interpolate(frame, [REVEAL_START, REVEAL_END], [0, fontSize * 0.46], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
      }}
    >
      <Interactive.Span
        name="Word DXY"
        style={{
          fontFamily: DXY_FONT,
          fontSize,
          fontWeight: 800,
          letterSpacing: "-0.035em",
          lineHeight: 1,
          color: DXY.white,
          translate: interpolate(
            frame,
            [REVEAL_START, REVEAL_END],
            [`${-fontSize * 0.5}px 0px`, "0px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            },
          ),
        }}
      >
        DXY
      </Interactive.Span>

      <Interactive.Span
        name="Word Side"
        style={{
          fontFamily: DXY_FONT,
          fontSize,
          fontWeight: 300,
          letterSpacing: "-0.01em",
          lineHeight: 1,
          marginLeft: fontSize * 0.22,
          backgroundImage: `linear-gradient(176deg, ${DXY.cyanBright} 0%, ${DXY.cyan} 54%, ${DXY.lime} 100%)`,
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent",
          WebkitTextFillColor: "transparent",
          translate: interpolate(
            frame,
            [REVEAL_START + 4, REVEAL_END + 4],
            [`${-fontSize * 0.5}px 0px`, "0px 0px"],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            },
          ),
        }}
      >
        Side
      </Interactive.Span>

      <Interactive.Div
        name="Wordmark glint"
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "50%",
          width: 300,
          marginLeft: -150,
          background:
            "radial-gradient(ellipse 46% 48% at 50% 50%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.24) 44%, rgba(255,255,255,0) 74%)",
          filter: "blur(22px)",
          mixBlendMode: "screen",
          pointerEvents: "none",
          translate: interpolate(frame, [72, 104], ["-620px 0px", "620px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.45, 0, 0.55, 1),
          }),
          opacity: interpolate(frame, [72, 78, 98, 104], [0, 1, 1, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </Interactive.Div>
  );
};
