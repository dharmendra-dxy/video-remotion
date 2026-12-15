import { loadFont } from "@remotion/google-fonts/Manrope";

const manrope = loadFont("normal", {
  weights: ["300", "400", "500", "700", "800"],
  subsets: ["latin"],
});

export const DXY_FONT = manrope.fontFamily;

export const waitForDxyFonts = async (): Promise<void> => {
  await manrope.waitUntilDone();
};

export const DXY = {
  void: "#04060A",
  deep: "#0A111B",
  steel: "#B9D8E8",
  cyan: "#2DD4BF",
  cyanBright: "#7FF3D6",
  lime: "#8DE32B",
  white: "#FFFFFF",
} as const;

/** Y of the stage edge: everything stands on it, reflections hang below it. */
export const STAGE_Y = 672;

/** Cap height of the name lockup. */
export const NAME_SIZE = 198;
