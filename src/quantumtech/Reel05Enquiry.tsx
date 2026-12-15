import React from "react";
import { ReelWhiteBlueShell } from "./ReelWhiteBlueShell";
import { REEL_05_DATA } from "./scripts/reel05";
import type { HookId } from "./types";

export type Reel05Props = {
  readonly title: string;
  readonly brandName: string;
  readonly platformTag: string;
  readonly durationSeconds: number;
  readonly voSrc: string;
  readonly musicSrc: string;
  readonly hookId?: HookId;
};

export const Reel05Enquiry: React.FC<Reel05Props> = (props) => (
  <ReelWhiteBlueShell
    {...props}
    outroTagline="इस एडमिशन सीज़न में एक भी पैरेंट मत खोइए"
    beats={REEL_05_DATA.beats}
    sfxCues={REEL_05_DATA.sfxCues}
  />
);
