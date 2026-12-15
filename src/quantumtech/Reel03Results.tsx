import React from "react";
import { ReelWhiteBlueShell } from "./ReelWhiteBlueShell";
import { REEL_03_DATA } from "./scripts/reel03";
import type { HookId } from "./types";

export type Reel03Props = {
  readonly title: string;
  readonly brandName: string;
  readonly platformTag: string;
  readonly durationSeconds: number;
  readonly voSrc: string;
  readonly musicSrc: string;
  readonly hookId?: HookId;
};

export const Reel03Results: React.FC<Reel03Props> = (props) => (
  <ReelWhiteBlueShell
    {...props}
    outroTagline="पूरी रात का काम — आधे घंटे में"
    beats={REEL_03_DATA.beats}
    sfxCues={REEL_03_DATA.sfxCues}
  />
);
