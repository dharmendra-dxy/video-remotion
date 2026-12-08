import { loadFont } from "@remotion/google-fonts/Manrope";

// Loads Manrope and blocks rendering until the font is ready.
// Components reference the family as the literal "Manrope" in their inline
// styles so that Studio can still edit those styles.
loadFont("normal", {
  weights: ["500", "800"],
  subsets: ["latin"],
});
