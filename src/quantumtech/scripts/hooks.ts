import type { Beat, CaptionWord, HookDefinition, HookId } from "../types";

export type PhraseSegment = {
  readonly text: string;
  readonly startSec: number;
  readonly endSec: number;
};

export const buildPhrasedWords = (
  segments: readonly PhraseSegment[],
): CaptionWord[] => {
  const result: CaptionWord[] = [];
  for (const seg of segments) {
    const words = seg.text.trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) continue;
    const step = (seg.endSec - seg.startSec) / words.length;
    words.forEach((word, idx) => {
      result.push({
        word,
        startSec: Number((seg.startSec + idx * step).toFixed(3)),
        endSec: Number((seg.startSec + (idx + 1) * step).toFixed(3)),
      });
    });
  }
  return result;
};

export const HOOK_BANK: readonly HookDefinition[] = [
  {
    id: "hook-1-money-leak",
    compId: "Hook01-MoneyLeak",
    label: "Hook 1 — पैसा लीक",
    hindi: "रजिस्टर का हिसाब = पैसा लीक",
    latin: "कहीं आपका पैसा कहीं और तो नहीं जा रहा?",
    voText:
      "जिस स्कूल का हिसाब रजिस्टर में है, उस स्कूल का पैसा कहीं और जा रहा है।",
    emotion: "[तीखा, आरोप जैसा]",
    isSolution: false,
    durationSeconds: 4.5,
    badgeText: "CASH LEAK ALERT",
    metricText: "₹ ??? बिना हिसाब गायब",
  },
  {
    id: "hook-2-missing-kids",
    compId: "Hook02-MissingKids",
    label: "Hook 2 — बिना बताए घर",
    hindi: "प्रिंसिपल साहब, एक सवाल...",
    latin: "कल कितने बच्चे बिना बताए घर चले गए?",
    voText:
      "प्रिंसिपल साहब, एक सवाल — कल कितने बच्चे बिना बताए घर चले गए?",
    emotion: "[सीधा, चुनौती]",
    isSolution: false,
    durationSeconds: 4.5,
    badgeText: "SAFETY CHECK",
    metricText: "गैरहाज़िरी की कोई खबर नहीं",
  },
  {
    id: "hook-3-small-town",
    compId: "Hook03-SmallTown",
    label: "Hook 3 — छोटा शहर बड़ा सिस्टम",
    hindi: "छोटे शहर का स्कूल...",
    latin: "बड़े सिस्टम का हक़दार नहीं? क्यों?",
    voText: "छोटे शहर का स्कूल बड़े सिस्टम का हक़दार नहीं? क्यों?",
    emotion: "[भावुक, गर्व के साथ]",
    isSolution: true,
    durationSeconds: 4.5,
    badgeText: "EVERY SCHOOL DESERVES MORE",
    metricText: "Quantum Tech Digital • छोटा बजट, बड़ा सिस्टम",
  },
  {
    id: "hook-4-almirah",
    compId: "Hook04-Almirah",
    label: "Hook 4 — कीमती अलमारी",
    hindi: "ये अलमारी सबसे कीमती है...",
    latin: "और आपके स्कूल की सबसे कमज़ोर चीज़ भी",
    voText:
      "ये अलमारी आपके स्कूल की सबसे कीमती चीज़ है। और सबसे कमज़ोर भी।",
    emotion: "[नाटकीय, ठहराव]",
    isSolution: false,
    durationSeconds: 4.5,
    badgeText: "SINGLE POINT OF FAILURE",
    metricText: "1 बारिश / दीमक = पूरा रिकॉर्ड ख़त्म",
  },
  {
    id: "hook-5-no-computer",
    compId: "Hook05-NoComputer",
    label: "Hook 5 — कंप्यूटर नहीं",
    hindi: "कंप्यूटर चलाने वाला कोई नहीं?",
    latin: "बस इसीलिए तो यह मोबाइल ऐप बना है",
    voText:
      "हमारे स्कूल में कंप्यूटर चलाने वाला कोई नहीं है — बस इसीलिए ये बना है।",
    emotion: "[अपनापन, हल्की हँसी]",
    isSolution: true,
    durationSeconds: 4.5,
    badgeText: "MOBILE FIRST • 100% HINDI",
    metricText: "सिर्फ़ मोबाइल • न ट्रेनिंग, न कंप्यूटर",
  },
];

export const getHookById = (
  hookId: HookId | undefined,
): HookDefinition | undefined => {
  if (!hookId || hookId === "default") return undefined;
  return HOOK_BANK.find((h) => h.id === hookId);
};

/**
 * Swaps an A/B hook from HOOK_BANK into Beat 1 (frame 0) of any reel,
 * adjusting caption word timings to fit Beat 1's window cleanly.
 */
export const applyHookToBeats = (
  beats: readonly Beat[],
  hookId?: HookId,
): readonly Beat[] => {
  const hook = getHookById(hookId);
  if (!hook || beats.length === 0) return beats;

  const first = beats[0];
  const captionEnd = Math.max(first.startSec + 1.5, first.endSec - 0.2);

  const swappedFirst: Beat = {
    ...first,
    hindi: hook.hindi,
    latin: hook.latin,
    emotion: hook.emotion,
    captionWords: buildPhrasedWords([
      {
        text: hook.voText,
        startSec: first.startSec + 0.05,
        endSec: captionEnd,
      },
    ]),
  };

  return [swappedFirst, ...beats.slice(1)];
};
