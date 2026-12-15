export type SceneKind =
  | "registerStack"
  | "paperChaos"
  | "emptyChair"
  | "phoneTap"
  | "featureOrbit"
  | "trustLine"
  | "logoOutro"
  | "calendarFees"
  | "threePiles"
  | "lostReceipt"
  | "feesPhone"
  | "qrDirectFlow"
  | "feesDashboard"
  | "nightLamp"
  | "manualMarksTear"
  | "parentLine"
  | "marksPrinter"
  | "examSuitePhone"
  | "clockPunchline"
  | "sevenRegistersRain"
  | "almirahTermites"
  | "accountantWalkout"
  | "allInOneDashboard"
  | "shieldAudit"
  | "enquiryDesk"
  | "enquiryPageFlip"
  | "moneyLoss"
  | "followupPhone";

export type QuantumThemeVariant = "dark" | "whiteBlue";

export type HookId =
  | "default"
  | "hook-1-money-leak"
  | "hook-2-missing-kids"
  | "hook-3-small-town"
  | "hook-4-almirah"
  | "hook-5-no-computer";

export type HookDefinition = {
  readonly id: Exclude<HookId, "default">;
  readonly compId: string;
  readonly label: string;
  readonly hindi: string;
  readonly latin: string;
  readonly voText: string;
  readonly emotion: string;
  readonly isSolution: boolean;
  readonly durationSeconds: number;
  readonly badgeText: string;
  readonly metricText: string;
};

export type TransitionKind = "cut" | "whipLeft" | "whipRight" | "wipe";

export type CaptionWord = {
  readonly word: string;
  readonly startSec: number;
  readonly endSec: number;
};

export type Beat = {
  readonly id: string;
  readonly startSec: number;
  readonly endSec: number;
  readonly scene: SceneKind;
  readonly transitionIn: TransitionKind;
  readonly isSolution: boolean;
  readonly hindi: string;
  readonly latin?: string;
  readonly emotion: string;
  readonly chips?: readonly string[];
  readonly captionWords: readonly CaptionWord[];
};

export type SfxCue = {
  readonly id: string;
  readonly src: string;
  readonly atSec: number;
  readonly durationSec: number;
  readonly volume: number;
};

export type ReelProps = {
  readonly title: string;
  readonly brandName: string;
  readonly platformTag: string;
  readonly durationSeconds: number;
  readonly voSrc: string;
  readonly musicSrc: string;
  readonly beats: readonly Beat[];
  readonly sfxCues: readonly SfxCue[];
};
