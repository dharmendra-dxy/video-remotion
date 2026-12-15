import React from "react";
import { ReelWhiteBlueShell } from "./ReelWhiteBlueShell";
import { REEL_04_DATA } from "./scripts/reel04";
import type { HookId } from "./types";

export type Reel04Props = {
  readonly title: string;
  readonly brandName: string;
  readonly platformTag: string;
  readonly durationSeconds: number;
  readonly voSrc: string;
  readonly musicSrc: string;
  readonly hookId?: HookId;
};

export const Reel04SevenRegisters: React.FC<Reel04Props> = (props) => (
  <ReelWhiteBlueShell
    {...props}
    outroTagline="छोटे शहर का स्कूल हो, बजट छोटा हो — फिर भी सिस्टम बड़ा होना चाहिए"
    showSchoolBadge
    beats={REEL_04_DATA.beats}
    sfxCues={REEL_04_DATA.sfxCues}
  />
);
