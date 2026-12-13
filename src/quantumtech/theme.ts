export const QT_COLORS = {
  bg: "#02050A", // near-black navy, product dark background
  bgLift: "#0A1018", // elevated card surface
  brand: "#F8C20D", // Quantum Tech Digital amber — primary solution accent
  brandDeep: "#8A6A05", // amber shadow / gradient end
  accent: "#00A7D7", // cyan, secondary rim/accent
  ink: "#090B0C", // dark text on amber
  paper: "#FDFCF7", // paper / light UI
  paperBeige: "#EAE2CF", // dusty register paper tone
  paperDark: "#C7BCA6", // shadow paper tone
  slateCold: "#0F172A", // cold problem tone
  danger: "#E5484D", // problem state
  ok: "#2FBF71", // solved state
  muted: "#94A3B8",
  white: "#FFFFFF",
} as const;

export const REEL_WIDTH = 1080;
export const REEL_HEIGHT = 1920;
export const REEL_FPS = 30;
export const REEL_DURATION_SEC = 39.5;
export const REEL_DURATION_FRAMES = Math.round(REEL_DURATION_SEC * REEL_FPS);

// Instagram Reels UI safe zone
export const SAFE_ZONE = {
  top: 120,
  bottom: 420,
  left: 80,
  right: 80,
  contentWidth: 1080 - 160,
  maxBottomY: 1920 - 420, // 1500
} as const;
