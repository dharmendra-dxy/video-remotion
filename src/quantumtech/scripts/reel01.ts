import type { CaptionWord, ReelProps } from "../types";

type PhraseSegment = {
  readonly text: string;
  readonly startSec: number;
  readonly endSec: number;
};

const buildPhrasedWords = (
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

export const REEL_01_DATA: ReelProps = {
  title: "हाज़िरी का रजिस्टर",
  brandName: "Quantum Tech Digital",
  platformTag: "School Management Platform",
  durationSeconds: 39.5,
  voSrc: "audio/quantumtech-reel-1.mp3",
  musicSrc: "",
  beats: [
    {
      id: "beat-1-hook",
      startSec: 0,
      endSec: 4.0,
      scene: "registerStack",
      transitionIn: "cut",
      isSolution: false,
      hindi: "आज कितने बच्चे absent हैं?",
      latin: "2 मिनट में बता पाएंगे?",
      emotion: "[सीधा सवाल, हल्की चुनौती — आँख में आँख डालकर]",
      captionWords: buildPhrasedWords([
        { text: "आज आपके स्कूल में कौन-कौन गैरहाज़िर है?", startSec: 0.02, endSec: 2.2 },
        { text: "दो मिनट में बता पाएंगे?", startSec: 2.63, endSec: 3.65 },
      ]),
    },
    {
      id: "beat-2-almirah",
      startSec: 4.0,
      endSec: 9.35,
      scene: "paperChaos",
      transitionIn: "whipLeft",
      isSolution: false,
      hindi: "रजिस्टर → अलमारी → ❓",
      latin: "पन्ने पलटते रहे, खबर वहीं रुक गई",
      emotion: "[धीमा, थका हुआ — रोज़ की कहानी]",
      captionWords: buildPhrasedWords([
        { text: "हाज़िरी रजिस्टर में,", startSec: 4.26, endSec: 5.54 },
        { text: "रजिस्टर अलमारी में...", startSec: 5.9, endSec: 7.07 },
        { text: "और अलमारी में पड़ी रह गई।", startSec: 7.6, endSec: 9.01 },
      ]),
    },
    {
      id: "beat-3-missing",
      startSec: 9.35,
      endSec: 14.4,
      scene: "emptyChair",
      transitionIn: "cut",
      isSolution: false,
      hindi: "बच्चा स्कूल ही नहीं पहुँचा",
      latin: "घर से तो सुबह निकला था...",
      emotion: "[रुककर, गंभीर — डर जगाने वाला, चिल्लाना नहीं]",
      captionWords: buildPhrasedWords([
        { text: "शाम को पता चला — बच्चा स्कूल ही नहीं पहुँचा।", startSec: 9.67, endSec: 12.26 },
        { text: "और घर से तो सुबह निकला था।", startSec: 12.75, endSec: 14.14 },
      ]),
    },
    {
      id: "beat-4-solution-tap",
      startSec: 14.4,
      endSec: 20.0,
      scene: "phoneTap",
      transitionIn: "whipRight",
      isSolution: true,
      hindi: "एक टैप = पैरेंट को खबर",
      latin: "उसी मिनट सीधा मैसेज",
      emotion: "[उम्मीद जगाते हुए, थोड़ा तेज़, ऊपर उठती आवाज़]",
      captionWords: buildPhrasedWords([
        { text: "अब ज़रा ये सोचिए —", startSec: 14.69, endSec: 15.58 },
        {
          text: "टीचर मोबाइल पर एक टैप करे, और उसी मिनट माँ-बाप को मैसेज चला जाए।",
          startSec: 16.11,
          endSec: 19.69,
        },
      ]),
    },
    {
      id: "beat-5-smartcard",
      startSec: 20.0,
      endSec: 28.85,
      scene: "featureOrbit",
      transitionIn: "wipe",
      isSolution: true,
      hindi: "हर अपडेट अपने आप पैरेंट्स तक",
      latin: "स्मार्ट कार्ड टच → घर पर तुरंत खबर",
      emotion: "[भरोसे के साथ, साफ़-साफ़, हर शब्द अलग]",
      chips: ["ABSENT", "LATE", "EARLY EXIT", "GATE PASS"],
      captionWords: buildPhrasedWords([
        { text: "हाज़िरी, लेट आना, जल्दी जाना, गेट पास —", startSec: 20.28, endSec: 23.36 },
        { text: "सब अपने आप पैरेंट्स तक।", startSec: 23.6, endSec: 25.19 },
        { text: "गेट पर स्मार्ट कार्ड टच हुआ,", startSec: 25.6, endSec: 27.15 },
        { text: "और घर पर खबर पहुँच गई।", startSec: 27.37, endSec: 28.65 },
      ]),
    },
    {
      id: "beat-6-simple",
      startSec: 28.85,
      endSec: 33.35,
      scene: "trustLine",
      transitionIn: "whipLeft",
      isSolution: true,
      hindi: "कंप्यूटर नहीं — सिर्फ़ मोबाइल",
      latin: "न ट्रेनिंग की ज़रूरत • हिंदी में, अपने मोबाइल पर",
      emotion: "[अपनापन, आश्वासन — जैसे कंधे पर हाथ रखकर]",
      captionWords: buildPhrasedWords([
        { text: "न कंप्यूटर की ज़रूरत, न किसी ट्रेनिंग की।", startSec: 29.06, endSec: 31.22 },
        { text: "हिंदी में, अपने मोबाइल पर।", startSec: 31.65, endSec: 33.12 },
      ]),
    },
    {
      id: "beat-7-outro",
      startSec: 33.35,
      endSec: 39.5,
      scene: "logoOutro",
      transitionIn: "cut",
      isSolution: true,
      hindi: "Quantum Tech Digital",
      latin: "School Management Platform • डेमो मुफ़्त",
      emotion: "[गर्मजोशी, मुस्कुराते हुए, आत्मविश्वास से]",
      captionWords: buildPhrasedWords([
        { text: "Quantum Tech Digital", startSec: 33.57, endSec: 34.61 },
        { text: "अपने स्कूल को कागज़ से आज़ाद कीजिए।", startSec: 34.94, endSec: 36.83 },
        { text: "डेमो मुफ़्त है,", startSec: 37.15, endSec: 37.84 },
        { text: "लिंक नीचे।", startSec: 38.15, endSec: 38.75 },
      ]),
    },
  ],
  sfxCues: [
    { id: "sfx-1-thud", src: "audio/ob-paper-thud.wav", atSec: 0.15, durationSec: 0.35, volume: 0.25 },
    { id: "sfx-2-whip", src: "audio/whip.wav", atSec: 3.95, durationSec: 0.18, volume: 0.22 },
    { id: "sfx-3-page", src: "audio/page-turn.wav", atSec: 4.3, durationSec: 0.4, volume: 0.3 },
    { id: "sfx-4-slam", src: "audio/ob-cabinet-slam.wav", atSec: 7.35, durationSec: 0.55, volume: 0.28 },
    { id: "sfx-5-tick", src: "audio/clock-tick.wav", atSec: 9.6, durationSec: 2.5, volume: 0.2 },
    { id: "sfx-6-alert", src: "audio/fd-error-beep.wav", atSec: 12.6, durationSec: 0.45, volume: 0.18 },
    { id: "sfx-7-whoosh", src: "audio/whoosh.wav", atSec: 14.35, durationSec: 0.18, volume: 0.32 },
    { id: "sfx-8-tap", src: "audio/click.wav", atSec: 16.4, durationSec: 0.4, volume: 0.38 },
    { id: "sfx-9-ping", src: "audio/ping.wav", atSec: 17.55, durationSec: 0.25, volume: 0.38 },
    { id: "sfx-10-switch", src: "audio/switch.wav", atSec: 20.1, durationSec: 0.33, volume: 0.22 },
    { id: "sfx-11-rfid", src: "audio/ding.wav", atSec: 26.2, durationSec: 1.35, volume: 0.36 },
    { id: "sfx-12-whip2", src: "audio/whip.wav", atSec: 28.8, durationSec: 0.18, volume: 0.22 },
    { id: "sfx-13-end", src: "audio/ping.wav", atSec: 33.45, durationSec: 0.25, volume: 0.3 },
  ],
};
