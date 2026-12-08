import { loadFont } from "@remotion/google-fonts/Manrope";

// Loads Manrope across weights for consistent typography across standalone
// scenes and the full product composition.
loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});
