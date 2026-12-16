import {
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
} from "remotion";

/** viewBox is 400x400 with the cube centred at (200,200), so CSS
 *  transform-origin "200px 200px" is the mark's true centre. */
const C = 200;
const R = 150;
const DX = 129.9; // R * cos(30deg)
const DY = 75; // R * sin(30deg)

const TOP_FACE = `M ${C - DX} ${C - DY} L ${C} ${C - R} L ${C + DX} ${C - DY} L ${C} ${C} Z`;
const RIGHT_FACE = `M ${C} ${C} L ${C + DX} ${C - DY} L ${C + DX} ${C + DY} L ${C} ${C + R} Z`;
const LEFT_FACE = `M ${C} ${C} L ${C} ${C + R} L ${C - DX} ${C + DY} L ${C - DX} ${C - DY} Z`;

/** Frames at which each face starts flying in, and where it flies in from. */
const FACES = [
  {
    key: "left",
    name: "Face left",
    d: LEFT_FACE,
    fill: "url(#dxyFaceLeft)",
    start: 6,
    from: "-150px 86px",
  },
  {
    key: "right",
    name: "Face right",
    d: RIGHT_FACE,
    fill: "url(#dxyFaceRight)",
    start: 11,
    from: "150px 86px",
  },
  {
    key: "top",
    name: "Face top",
    d: TOP_FACE,
    fill: "url(#dxyFaceTop)",
    start: 16,
    from: "0px -180px",
  },
] as const;

const RING_R = 182;
const RING_LENGTH = 2 * Math.PI * RING_R;

const Face: React.FC<Omit<(typeof FACES)[number], "key">> = ({
  name,
  d,
  fill,
  start,
  from,
}) => {
  const frame = useCurrentFrame();

  return (
    <Interactive.Path
      name={name}
      d={d}
      fill={fill}
      stroke={fill}
      strokeWidth={1.2}
      strokeLinejoin="round"
      style={{
        translate: interpolate(frame, [start, start + 20], [from, "0px 0px"], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.18, 1.04, 0.3, 1),
        }),
        opacity: interpolate(frame, [start, start + 7], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    />
  );
};

/** The isometric mark: three faces fly together, then an orbit arc circles it. */
export const LogoMark: React.FC<{ readonly size: number }> = ({ size }) => {
  const frame = useCurrentFrame();

  return (
    <Interactive.Svg
      name="Logo mark"
      width={size}
      height={size}
      viewBox="0 0 400 400"
      style={{
        overflow: "visible",
        transformOrigin: "200px 200px",
        scale: interpolate(frame, [30, 36, 44, 52], [1, 1.07, 0.98, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.3, 0, 0.3, 1),
          output: "perceptual-scale",
        }),
      }}
    >
      <defs>
        <linearGradient id="dxyFaceTop" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D4EFE8" />
        </linearGradient>
        <linearGradient id="dxyFaceRight" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#36E2CB" />
          <stop offset="100%" stopColor="#15A28D" />
        </linearGradient>
        <linearGradient id="dxyFaceLeft" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#17756A" />
          <stop offset="100%" stopColor="#0B4A43" />
        </linearGradient>
      </defs>

      <Interactive.Circle
        name="Orbit track"
        cx={C}
        cy={C}
        r={RING_R}
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth={2}
        strokeDasharray={RING_LENGTH}
        style={{
          transformOrigin: "200px 200px",
          rotate: "-90deg",
          strokeDashoffset: interpolate(
            frame,
            [30, 58],
            [RING_LENGTH, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            },
          ),
        }}
      />

      {FACES.map(({ key, ...face }) => (
        <Face key={key} {...face} />
      ))}

      <Interactive.Circle
        name="Orbit arc"
        cx={C}
        cy={C}
        r={RING_R}
        fill="none"
        stroke="#8DE32B"
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray={`${Math.round(RING_LENGTH * 0.2)} ${Math.round(RING_LENGTH * 0.8)}`}
        style={{
          transformOrigin: "200px 200px",
          opacity: interpolate(frame, [44, 58], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          rotate: interpolate(frame, [44, 150], ["-120deg", "260deg"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.2, 0, 0.25, 1),
          }),
        }}
      />

      <Interactive.Circle
        name="Impact pulse"
        cx={C}
        cy={C}
        fill="none"
        stroke="#7FF3D6"
        strokeWidth={4}
        style={{
          r: interpolate(frame, [30, 56], [120, 230], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
          opacity: interpolate(frame, [30, 34, 56], [0, 0.55, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </Interactive.Svg>
  );
};
