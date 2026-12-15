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

export const REEL_02_DATA: ReelProps = {
  title: "किसकी फीस बाकी है?",
  brandName: "Quantum Tech Digital",
  platformTag: "School Management Platform",
  durationSeconds: 47,
  voSrc: "audio/quantumtech-reel-2.mp3",
  musicSrc: "",
  beats: [
    {
      id: "beat-1-hook-fees",
      startSec: 0,
      endSec: 5.7,
      scene: "calendarFees",
      transitionIn: "cut",
      isSolution: false,
      hindi: "कितनी फीस बाकी है? एग्ज़ैक्ट।",
      latin: "महीने की 10 तारीख़ • अभी का सही नंबर बताइए",
      emotion: "[तीखा, सीधा — accountant से सवाल पूछने वाले अंदाज़ में]",
      captionWords: buildPhrasedWords([
        { text: "महीने की दस तारीख़।", startSec: 0.04, endSec: 1.4 },
        { text: "बताइए —", startSec: 1.88, endSec: 2.26 },
        { text: "इस वक़्त कितनी फीस बाकी है?", startSec: 2.78, endSec: 4.2 },
        { text: "एग्ज़ैक्ट नंबर।", startSec: 4.6, endSec: 5.44 },
      ]),
    },
    {
      id: "beat-2-three-piles",
      startSec: 5.7,
      endSec: 10.85,
      scene: "threePiles",
      transitionIn: "whipLeft",
      isSolution: false,
      hindi: "रसीद बुक + कच्चा रजिस्टर + 3 दिन",
      latin: "डिफॉल्टर लिस्ट बनाने में पूरा हफ़्ता निकल जाता है",
      emotion: "[झुंझलाहट के साथ, गिनते हुए]",
      captionWords: buildPhrasedWords([
        { text: "रसीद बुक अलग,", startSec: 5.92, endSec: 7.06 },
        { text: "कच्चा रजिस्टर अलग,", startSec: 7.3, endSec: 8.42 },
        { text: "और डिफॉल्टर की लिस्ट बनाने में तीन दिन।", startSec: 8.62, endSec: 10.6 },
      ]),
    },
    {
      id: "beat-3-lost-receipt",
      startSec: 10.85,
      endSec: 17.68,
      scene: "lostReceipt",
      transitionIn: "cut",
      isSolution: false,
      hindi: '"जमा कर दी थी साहब..."',
      latin: "रसीद? वो मिल नहीं रही ❓",
      emotion: "[हार मानते हुए, हल्का तंज़ — relatable मज़ाक]",
      captionWords: buildPhrasedWords([
        { text: "और पैरेंट कहता है —", startSec: 11.08, endSec: 12.54 },
        { text: '"साहब, मैंने तो जमा कर दी थी।"', startSec: 12.88, endSec: 14.64 },
        { text: "रसीद?", startSec: 15.14, endSec: 15.6 },
        { text: "वो", startSec: 16.14, endSec: 16.6 },
        { text: "मिल नहीं रही।", startSec: 16.82, endSec: 17.44 },
      ]),
    },
    {
      id: "beat-4-solution-fees",
      startSec: 17.68,
      endSec: 26.48,
      scene: "feesPhone",
      transitionIn: "whipRight",
      isSolution: true,
      hindi: "ऑटो रसीद · डिफॉल्टर लिस्ट",
      latin: "Quantum Tech Digital — School Management Platform",
      emotion: "[तेज़, साफ़, समाधान वाला भरोसा]",
      chips: [
        "फीस स्ट्रक्चर",
        "ऑटो रसीद",
        "डिफॉल्टर लिस्ट",
        "WhatsApp रिमाइंडर",
      ],
      captionWords: buildPhrasedWords([
        {
          text: "स्कूल मैनेजमेंट सॉफ्टवेयर में हर क्लास की फीस सेट,",
          startSec: 17.9,
          endSec: 20.66,
        },
        {
          text: "हर पेमेंट की रसीद अपने आप,",
          startSec: 21.0,
          endSec: 22.46,
        },
        {
          text: "और डिफॉल्टर लिस्ट एक सेकंड में।",
          startSec: 22.76,
          endSec: 24.48,
        },
        {
          text: "साथ में WhatsApp रिमाइंडर।",
          startSec: 24.84,
          endSec: 26.24,
        },
      ]),
    },
    {
      id: "beat-5-upi-direct",
      startSec: 26.48,
      endSec: 34.88,
      scene: "qrDirectFlow",
      transitionIn: "wipe",
      isSolution: true,
      hindi: "पैसा सीधा स्कूल के खाते में",
      latin: "UPI पेमेंट • बीच में कोई नहीं",
      emotion: "[ठहरकर, ज़ोर देकर — भरोसे की लाइन, धीमा बोलें]",
      captionWords: buildPhrasedWords([
        { text: "और सबसे ज़रूरी बात —", startSec: 26.7, endSec: 27.98 },
        {
          text: "पैरेंट UPI से पेमेंट करे तो पैसा सीधा स्कूल के अपने खाते में जाता है।",
          startSec: 28.62,
          endSec: 33.08,
        },
        { text: "बीच में कोई नहीं।", startSec: 33.52, endSec: 34.64 },
      ]),
    },
    {
      id: "beat-6-ledger-salary",
      startSec: 34.88,
      endSec: 40.82,
      scene: "feesDashboard",
      transitionIn: "whipLeft",
      isSolution: true,
      hindi: "लेजर · सैलरी · पूरा हिसाब",
      latin: "एकाउंटेंट छुट्टी पर हो, तब भी सब एक जगह",
      emotion: "[शांत, व्यावहारिक]",
      captionWords: buildPhrasedWords([
        { text: "लेजर, स्टाफ़ सैलरी, पूरा हिसाब —", startSec: 35.1, endSec: 37.5 },
        { text: "एक जगह।", startSec: 37.88, endSec: 38.34 },
        { text: "एकाउंटेंट छुट्टी पर हो,", startSec: 38.72, endSec: 40.0 },
        { text: "तब भी।", startSec: 40.22, endSec: 40.6 },
      ]),
    },
    {
      id: "beat-7-outro",
      startSec: 40.82,
      endSec: 47.0,
      scene: "logoOutro",
      transitionIn: "cut",
      isSolution: true,
      hindi: "Quantum Tech Digital",
      latin: "School Management Platform • डेमो मुफ़्त",
      emotion: "[मुस्कुराते हुए, मालिकाना गर्व के साथ]",
      captionWords: buildPhrasedWords([
        { text: "फीस का हिसाब अब रजिस्टर में नहीं,", startSec: 41.04, endSec: 43.1 },
        { text: "आपकी जेब में।", startSec: 43.32, endSec: 44.28 },
        { text: "डेमो के लिए लिंक नीचे।", startSec: 44.74, endSec: 45.98 },
      ]),
    },
  ],
  sfxCues: [
    { id: "r2-sfx-1-page", src: "audio/page-turn.wav", atSec: 0.45, durationSec: 0.38, volume: 0.25 },
    { id: "r2-sfx-2-whip1", src: "audio/whip.wav", atSec: 5.65, durationSec: 0.16, volume: 0.2 },
    { id: "r2-sfx-3-thud1", src: "audio/ob-paper-thud.wav", atSec: 5.85, durationSec: 0.34, volume: 0.24 },
    { id: "r2-sfx-4-thud2", src: "audio/ob-paper-thud.wav", atSec: 7.25, durationSec: 0.34, volume: 0.24 },
    { id: "r2-sfx-5-calc", src: "audio/fd-keyboard-clatter.wav", atSec: 8.1, durationSec: 1.5, volume: 0.14 },
    { id: "r2-sfx-6-whip2", src: "audio/whip.wav", atSec: 10.8, durationSec: 0.16, volume: 0.18 },
    { id: "r2-sfx-7-rustle", src: "audio/page-turn.wav", atSec: 15.0, durationSec: 0.38, volume: 0.26 },
    { id: "r2-sfx-8-err", src: "audio/fd-error-beep.wav", atSec: 16.2, durationSec: 0.42, volume: 0.18 },
    { id: "r2-sfx-9-whoosh", src: "audio/whoosh.wav", atSec: 17.62, durationSec: 0.14, volume: 0.28 },
    { id: "r2-sfx-10-print", src: "audio/switch.wav", atSec: 20.95, durationSec: 0.32, volume: 0.24 },
    { id: "r2-sfx-11-pop", src: "audio/click.wav", atSec: 22.8, durationSec: 0.35, volume: 0.26 },
    { id: "r2-sfx-12-ping", src: "audio/ping.wav", atSec: 24.75, durationSec: 0.2, volume: 0.28 },
    { id: "r2-sfx-13-ding", src: "audio/ding.wav", atSec: 30.8, durationSec: 1.2, volume: 0.3 },
    { id: "r2-sfx-14-thunk", src: "audio/oe-button-thunk.wav", atSec: 33.15, durationSec: 0.55, volume: 0.24 },
    { id: "r2-sfx-15-whip3", src: "audio/whip.wav", atSec: 34.82, durationSec: 0.16, volume: 0.2 },
    { id: "r2-sfx-16-end", src: "audio/ping.wav", atSec: 40.9, durationSec: 0.2, volume: 0.25 },
  ],
};
