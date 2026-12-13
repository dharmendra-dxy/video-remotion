import { Easing, interpolate, spring } from "remotion";

export const ENTER = { damping: 200, mass: 0.6, stiffness: 120 } as const;
export const POP = { damping: 12, mass: 0.4, stiffness: 180 } as const;
export const SNAPPY = { damping: 24, mass: 0.5, stiffness: 220 } as const;

export type EmotionProfile = {
  readonly mode: "sharp" | "weary" | "grave" | "energetic" | "confident";
  readonly idleAmplitude: number;
  readonly textRiseFrames: number;
  readonly usePop: boolean;
};

export const getEmotionMotion = (emotion: string): EmotionProfile => {
  if (
    emotion.includes("तीखा") ||
    emotion.includes("चुनौती") ||
    emotion.includes("सीधा सवाल")
  ) {
    return {
      mode: "sharp",
      idleAmplitude: 0.45,
      textRiseFrames: 5,
      usePop: false,
    };
  }
  if (
    emotion.includes("थका") ||
    emotion.includes("धीमा") ||
    emotion.includes("अफ़सोस")
  ) {
    return {
      mode: "weary",
      idleAmplitude: 0.25,
      textRiseFrames: 12,
      usePop: false,
    };
  }
  if (
    emotion.includes("गंभीर") ||
    emotion.includes("नाटकीय") ||
    emotion.includes("ठहराव")
  ) {
    return {
      mode: "grave",
      idleAmplitude: 0.15,
      textRiseFrames: 9,
      usePop: false,
    };
  }
  if (
    emotion.includes("उम्मीद") ||
    emotion.includes("जोश") ||
    emotion.includes("तेज़")
  ) {
    return {
      mode: "energetic",
      idleAmplitude: 1.0,
      textRiseFrames: 6,
      usePop: true,
    };
  }
  return {
    mode: "confident",
    idleAmplitude: 0.65,
    textRiseFrames: 7,
    usePop: true,
  };
};

export const enterMotion = (
  frame: number,
  fps: number,
  delayFrames = 0,
  usePop = false,
): {
  readonly opacity: number;
  readonly translateY: number;
  readonly scale: number;
} => {
  const local = Math.max(0, frame - delayFrames);
  const sp = spring({
    frame: local,
    fps,
    config: usePop ? POP : ENTER,
  });

  const opacity = interpolate(local, [0, 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(sp, [0, 1], [40, 0]);
  const scale = interpolate(sp, [0, 1], [0.94, 1]);

  return { opacity, translateY, scale };
};

export const frameZeroEnterMotion = (
  frame: number,
  fps: number,
): {
  readonly opacity: number;
  readonly translateY: number;
  readonly scale: number;
} => {
  // Frame 0 is the Instagram Reels thumbnail — keep headline legible at frame 0
  // with a subtle snappy settle over the first 6 frames.
  const sp = spring({
    frame,
    fps,
    config: ENTER,
  });
  const scale = interpolate(sp, [0, 1], [0.97, 1]);
  const translateY = interpolate(sp, [0, 1], [6, 0]);
  return { opacity: 1, translateY, scale };
};

export const breathingScale = (frame: number): number =>
  1 + Math.sin(frame / 90) * 0.015;

export const beatWordPunch = (
  currentSec: number,
  words: readonly { readonly startSec: number; readonly endSec: number }[],
): number => {
  for (const w of words) {
    const dt = currentSec - w.startSec;
    if (dt >= 0 && dt <= 0.1) {
      return interpolate(dt, [0, 0.05, 0.1], [1, 1.03, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
  }
  return 1;
};

export const whipProgress = (localFrame: number, durationFrames = 5): number =>
  interpolate(localFrame, [0, durationFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
