import { loadFont as loadDevanagari } from "@remotion/google-fonts/NotoSansDevanagari";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";

const devanagari = loadDevanagari("normal", {
  weights: ["500", "700", "800"],
  subsets: ["devanagari"],
});

const poppins = loadPoppins("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const FONT_DEVANAGARI = devanagari.fontFamily;
export const FONT_LATIN = poppins.fontFamily;
export const FONT_STACK = `"${poppins.fontFamily}", "${devanagari.fontFamily}", sans-serif`;

export const waitForQuantumFonts = async (): Promise<void> => {
  await Promise.all([devanagari.waitUntilDone(), poppins.waitUntilDone()]);
};
