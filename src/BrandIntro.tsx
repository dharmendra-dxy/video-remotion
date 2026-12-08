import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Wordmark } from "./Wordmark";
import "./font";

export const BrandIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#06080C",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Interactive.Div
        name="Accent glow"
        style={{
          position: "absolute",
          width: 1700,
          height: 1700,
          borderRadius: 9999,
          background:
            "radial-gradient(circle, rgba(45,212,191,0.20) 0%, rgba(45,212,191,0.06) 42%, rgba(6,8,12,0) 68%)",
          opacity: interpolate(frame, [0, 0.9 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          scale: interpolate(frame, [0, 3 * fps], [0.65, 1.1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
            output: "perceptual-scale",
          }),
        }}
      />

      <Interactive.Div
        name="Lockup"
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          opacity: interpolate(
            frame,
            [durationInFrames - 22, durationInFrames - 4],
            [1, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.4, 0, 1, 1),
            },
          ),
        }}
      >
        <Interactive.Svg
          name="Time mark"
          width={200}
          height={200}
          viewBox="0 0 200 200"
          style={{
            position: "absolute",
            translate: "0px -250px",
            opacity: interpolate(frame, [0.2 * fps, 0.9 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            scale: interpolate(frame, [0.2 * fps, 1.2 * fps], [0.4, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 200 }),
              output: "perceptual-scale",
            }),
          }}
        >
          <Interactive.Circle
            name="Ring"
            cx={100}
            cy={100}
            r={78}
            fill="none"
            stroke="rgba(255,255,255,0.13)"
            strokeWidth={11}
          />
          <Interactive.Path
            name="Sweep"
            d="M 100 22 A 78 78 0 0 1 178 100"
            fill="none"
            stroke="#2DD4BF"
            strokeWidth={11}
            strokeLinecap="round"
            style={{
              transformOrigin: "100px 100px",
              rotate: interpolate(
                frame,
                [0.3 * fps, 2.6 * fps],
                ["-40deg", "320deg"],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.65, 0, 0.35, 1),
                },
              ),
            }}
          />
          <Interactive.Circle
            name="Center dot"
            cx={100}
            cy={100}
            r={13}
            fill="#2DD4BF"
          />
        </Interactive.Svg>

        <Wordmark
          name="Wordmark"
          style={{
            position: "absolute",
            fontFamily: "Manrope",
            fontSize: 184,
            fontWeight: 800,
            letterSpacing: "-0.045em",
            color: "#FFFFFF",
            translate: interpolate(
              frame,
              [0.8 * fps, 1.8 * fps],
              ["0px 50px", "0px 10px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 200 }),
              },
            ),
            opacity: interpolate(frame, [0.8 * fps, 1.6 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          TrueTym
        </Wordmark>

        <Interactive.Div
          name="Accent rule"
          style={{
            position: "absolute",
            height: 6,
            borderRadius: 9999,
            background:
              "linear-gradient(90deg, rgba(45,212,191,0) 0%, #2DD4BF 50%, rgba(45,212,191,0) 100%)",
            translate: "0px 140px",
            width: interpolate(frame, [1.5 * fps, 2.4 * fps], [0, 420], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        />

        <Interactive.Div
          name="Tagline"
          style={{
            position: "absolute",
            fontFamily: "Manrope",
            fontSize: 64,
            fontWeight: 500,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.64)",
            whiteSpace: "nowrap",
            translate: interpolate(
              frame,
              [1.9 * fps, 2.8 * fps],
              ["0px 275px", "0px 250px"],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.16, 1, 0.3, 1),
              },
            ),
            opacity: interpolate(frame, [1.9 * fps, 2.8 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Time, tracked truthfully
        </Interactive.Div>
      </Interactive.Div>
    </AbsoluteFill>
  );
};
