import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { LogoMark } from "./LogoMark";
import { LogoWordmark } from "./LogoWordmark";
import { DXY } from "./theme";

export type DxySideLogoProps = {
  /** horizontal = mark beside the word (16:9); stacked = mark above it (9:16). */
  readonly layout: "horizontal" | "stacked";
};

const MARK_SIZE = 300;
const WORD_SIZE = 108;

const Backlight: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <>
      <Interactive.Div
        name="Mark backlight"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(44% 46% at 50% 50%, rgba(45,212,191,0.26) 0%, rgba(45,212,191,0.07) 40%, rgba(45,212,191,0) 70%)",
          mixBlendMode: "screen",
          pointerEvents: "none",
          opacity: interpolate(frame, [6, 30, 40, 150], [0, 0.5, 1, 0.8], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [6, 44], [0.6, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      />
      <Interactive.Div
        name="Vignette"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(76% 66% at 50% 50%, rgba(0,0,0,0) 46%, rgba(0,0,0,0.45) 78%, rgba(0,0,0,0.8) 100%)",
          pointerEvents: "none",
        }}
      />
    </>
  );
};

const Divider: React.FC<{ readonly stacked: boolean }> = ({ stacked }) => {
  const frame = useCurrentFrame();

  const grow = interpolate(frame, [26, 44], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  return (
    <Interactive.Div
      name="Lockup divider"
      style={{
        width: stacked ? 190 : 3,
        height: stacked ? 3 : 170,
        marginLeft: stacked ? 0 : 52,
        marginTop: stacked ? 30 : 0,
        marginBottom: stacked ? 26 : 0,
        borderRadius: 9999,
        background: stacked
          ? `linear-gradient(90deg, rgba(45,212,191,0) 0%, ${DXY.cyan} 50%, rgba(45,212,191,0) 100%)`
          : `linear-gradient(180deg, rgba(45,212,191,0) 0%, ${DXY.cyan} 50%, rgba(45,212,191,0) 100%)`,
        flexShrink: 0,
        scale: stacked ? `${grow} 1` : `1 ${grow}`,
      }}
    />
  );
};

/** The whole lockup: breathes gently once it has locked, so the hold is alive. */
const Lockup: React.FC<DxySideLogoProps> = ({ layout }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const stacked = layout === "stacked";

  const fit = stacked
    ? Math.min(width / 720, height / 1320)
    : Math.min(width / 1500, height / 760);

  return (
    <Interactive.Div
      name="Lockup"
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: stacked ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        transformOrigin: "50% 50%",
        scale: `${(
          fit *
          interpolate(frame, [4, 60], [1.24, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          })
        ).toFixed(4)}`,
        translate: interpolate(
          frame,
          [60, 105, durationInFrames],
          ["0px 0px", "0px -7px", "0px 0px"],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.45, 0, 0.55, 1),
          },
        ),
      }}
    >
      <LogoMark size={MARK_SIZE} />
      <Divider stacked={stacked} />
      <LogoWordmark fontSize={WORD_SIZE} stacked={stacked} />
    </Interactive.Div>
  );
};

export const DxySideLogo: React.FC<DxySideLogoProps> = ({ layout }) => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(110% 80% at 50% 42%, #111C28 0%, ${DXY.deep} 48%, ${DXY.void} 100%)`,
        overflow: "hidden",
      }}
    >
      <Backlight />
      <Lockup layout={layout} />
    </AbsoluteFill>
  );
};
