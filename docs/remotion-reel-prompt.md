# Remotion build prompt — MyESathi Instagram reels (2D + 3D, 9:16)

Copy everything between the `---PROMPT START---` and `---PROMPT END---` markers into a fresh coding agent session inside a new Remotion project. Feed it one script from `marketing/reel-scripts.md` at a time.

---PROMPT START---

You are building a vertical social-media reel renderer in **Remotion 4** (React + TypeScript) for an Indian school-management product called **MyESathi**. The reel mixes **2D motion graphics** with **real 3D objects** (a phone, a floating dashboard, a stack of registers). Output is one MP4 per script, 1080×1920, 30fps, 30–45 seconds, caption-burned, built to be posted as an Instagram Reel / YouTube Short targeting school owners in Tier-2 and Tier-3 India.

## 1. Reference style
Model the pacing and composition on product reels like `@perch_tap` on Instagram: near-black background, one oversized 3D phone as the hero, the real product UI playing inside its screen, big bold bilingual text that snaps in on the beat, flat 2D cards orbiting the phone in depth, and a hard cut every 2–3 seconds. Nothing floats aimlessly — every element enters with intent, holds still while it is read, and leaves fast.

## 2. Stack — install exactly this
```
npx create-video@latest --blank myesathi-reels
npm i @remotion/three three @react-three/fiber @react-three/drei
npm i @remotion/google-fonts @remotion/media-utils @remotion/transitions @remotion/shapes @remotion/noise zod
```
- 3D goes through `<ThreeCanvas>` from `@remotion/three` (never a raw `<Canvas>` — frames must be deterministic).
- Fonts: `@remotion/google-fonts/NotoSansDevanagari` for Hindi, `@remotion/google-fonts/Poppins` (700/800) for Latin and numerals. Load both via `loadFont()` and await `waitForFonts()` in `calculateMetadata` so no frame renders with a fallback font.
- No `Math.random()`, no `Date.now()`, no CSS animations, no `requestAnimationFrame`. Every value derives from `useCurrentFrame()`.

## 3. Composition contract
```ts
// src/Root.tsx
<Composition
  id="Reel01-Attendance"
  component={Reel}
  width={1080}
  height={1920}
  fps={30}
  durationInFrames={38 * 30}
  schema={reelSchema}
  defaultProps={reel01}
  calculateMetadata={({ props }) => ({
    durationInFrames: Math.round(props.durationSeconds * 30),
  })}
/>
```
The script is **data, not markup**. One zod schema, one JSON file per reel:
```ts
const beatSchema = z.object({
  id: z.string(),
  startSec: z.number(),
  endSec: z.number(),
  scene: z.enum(['registerStack','paperChaos','emptyChair','phoneTap','featureOrbit','trustLine','logoOutro','qrFlow','marksGrid','enquiryList','dashboardReveal']),
  hindi: z.string(),              // on-screen headline, Devanagari
  latin: z.string().optional(),   // small support line
  captionWords: z.array(z.object({ word: z.string(), startSec: z.number(), endSec: z.number() })),
  emotion: z.string(),            // from the script's [brackets] — drives motion intensity, see §7
  chips: z.array(z.string()).optional(), // e.g. ['ABSENT','LATE','GATE PASS']
});
```
Render beats with `<Series>` or absolute `<Sequence from={startSec*fps}>`. Adding a reel must mean adding a JSON file and nothing else.

## 4. Design tokens (pulled from the real product theme — do not invent colours)
```ts
export const C = {
  bg:        '#02050A',   // near-black navy, product dark background
  bgLift:    '#0A1018',   // card surface
  brand:     '#F8C20D',   // MyESathi amber — primary accent
  brandDeep: '#8A6A05',   // amber shadow / gradient end
  accent:    '#00A7D7',   // cyan, secondary accent, use sparingly
  ink:       '#090B0C',   // text on amber
  paper:     '#FDFCF7',   // paper / light UI
  danger:    '#E5484D',   // problem state
  ok:        '#2FBF71',   // solved state
};
```
Rules: amber is for the *solution*, never for the problem. Problem scenes are desaturated paper-beige + `danger`. The moment the VO turns to the solution, the whole frame shifts to black + amber — that colour flip is the emotional pivot of the reel. Radius 24–40px on cards. One soft amber key light at 35° in every 3D scene, plus a cyan rim light from behind for separation.

## 5. Layout safety (Instagram Reels UI)
- Canvas 1080×1920. **Safe zone: 120px top, 420px bottom, 80px sides.** No text, logo or CTA outside it.
- Headline band sits at y 480–760. The 3D hero occupies y 760–1500. Captions sit at y 1420–1520 (just above the bottom unsafe area).
- Frame 1 must already contain the hook headline — it becomes the thumbnail.

## 6. Scene components to build (`src/scenes/`)
**3D scenes** (inside `<ThreeCanvas linear camera={{ fov: 32, position: [0, 0, 7] }}>`):
1. `RegisterStack3D` — 7 stacked registers, each a `RoundedBox` (2.6 × 0.18 × 3.4) with a paper-beige material and a dark spine strip. They drop in one per 4 frames with a spring bounce and a dust puff (`@remotion/noise`-driven points). On the "solution" beat they disintegrate upward into ~2000 amber `Points` that funnel into the phone's screen. This dissolve is the signature shot — reuse it in every reel.
2. `Phone3D` — a rounded box 2.1 × 4.4 × 0.22, near-black body, amber rim via `meshStandardMaterial` with `emissive`. The screen is a `<planeGeometry>` whose texture comes from a real app screen recording: load it with `useVideoTexture()` from `@remotion/three` wrapped in `<Suspense>` + `delayRender`. Idle motion: ±4° yaw and ±2° pitch from a slow sine, amplitude scaled by the beat's emotion. On a tap beat, draw an expanding ring on the screen plane and nudge the phone 0.03 units back (a real press).
3. `Dashboard3D` — 5 glass panels at z = −1.2 → +1.4, each a `RoundedBox` 2.4 × 1.4 × 0.04 with `transmission: 0.6`, `roughness: 0.15`, carrying an HTML-rendered stat tile baked to texture (students / present today / fees collected / pending / staff). Camera dollies from z 9 → 6.2 while panels parallax at different rates. Add `<Environment preset="city" />` from drei for believable glass.
4. `SmartCardTap3D` — an RFID card (1.6 × 1.0 × 0.03, amber) swings to a wall reader; on contact the reader flashes `ok` green, and a message bubble sprite launches off-screen toward the phone.
5. `ReportCardPrinter3D` — cards eject from a printer slot one per 3 frames, fan out in an arc, then stack. Use for Reel 3.
6. `QrMoneyFlow3D` — a QR plane, a bank-building icon plane, and an amber dashed line animating from QR → bank with a `strokeDashoffset` equivalent (animate a tube's `drawRange`). A red ✕ appears on an intermediary node, then the node vanishes: "बीच में कोई नहीं".

**2D scenes** (plain absolutely-positioned DOM, no 3D):
7. `PaperChaos2D` — register pages flipping, ink spreading (animated SVG blob), a padlock clicking shut on an almirah. Paper-cut look: hard shadows, 2–3 flat tones, slight 1.5° rotation on each element.
8. `EmptyChair2D` — one empty bench, a clock whose hands sweep 8:00 → 17:00 in 20 frames, colour grading cooling as it spins.
9. `FeatureChips2D` — the beat's `chips` array as pills that snap in staggered 3 frames apart, each with an icon, orbiting the 3D phone in screen space (render over the ThreeCanvas with a shared z-order, not inside it).
10. `MoneyCounter2D` — a ₹ figure counting up with `interpolate` + `Intl.NumberFormat('en-IN')`, then turning `danger` red and dropping. Reel 5.
11. `MarksGrid2D` — a spreadsheet grid where numbers type in cell by cell, then the total/percentage/grade columns auto-fill in a single amber sweep. Reel 3.
12. `LogoOutro` — logo lock-up from `public/logo.png`, tagline, and a pulsing CTA chip. Hold 24 frames, then cut to a frame that visually matches frame 1 so the loop is seamless.

## 7. Motion system — the part that makes it feel professional
Put every animation in `src/anim.ts`; scenes may not call `interpolate` with raw magic numbers.
```ts
export const ENTER = { damping: 200, mass: 0.6, stiffness: 120 }; // no overshoot, for text
export const POP   = { damping: 12,  mass: 0.4, stiffness: 180 }; // overshoot, for chips/cards
```
- Text enters as: `opacity` 0→1 over 5 frames + `translateY` 40→0 + `scale` 0.94→1, all on `spring({ frame, fps, config: ENTER })`. Never linear, never fade-only.
- **Punch on beat:** on each caption word, scale the headline by 1.03 for 3 frames. Pass a `beatFrames: number[]` prop (markers from the VO/music) and drive all accents from it.
- **Transitions between beats:** alternate between a 4-frame whip-pan (`translateX` ±300 + 12px motion blur via a stacked-opacity trick), a 6-frame `linearTiming` wipe from `@remotion/transitions`, and a hard cut. Never cross-fade — cross-fades read as cheap.
- **Emotion → motion mapping.** Read the beat's `emotion` string and scale the motion:
  | emotion keyword | camera | text | cut rhythm |
  |---|---|---|---|
  | सीधा सवाल / तीखा / चुनौती | fast push-in, 0.5s | hard snap, no overshoot | 2s |
  | थका हुआ / धीमा / अफ़सोस | slow drift, almost static | slow 12-frame rise, low contrast | 3.5s |
  | गंभीर / नाटकीय / ठहराव | hold completely still, then 1 sharp move | one word at a time | 4s + 300ms silence |
  | उम्मीद / जोश / तेज़ | dolly in + slight roll | POP spring, overshoot | 1.2s |
  | भरोसा / आश्वासन / गर्व | locked-off, breathing scale 1.0→1.02 | centred, generous spacing | 2.5s |
- Add a global 1.5% `scale` breathing loop over the whole composition (`1 + Math.sin(frame/90)*0.015`) so no frame is ever truly static.
- Grain + vignette overlay on top of everything at 6% opacity: it hides banding in the near-black background and makes 3D and 2D sit in the same world.

## 8. Audio
- `<Audio src={staticFile('vo/reel01.mp3')} />` at full volume, plus a music bed at `volume={f => interpolate(...)}` ducked to 0.12 whenever VO plays, 0.35 in gaps.
- SFX per the script's production notes: `paper-rustle`, `stamp`, `whoosh`, `phone-pop`, `coin-ding`, `printer`. Mount each as its own `<Sequence>` so frame-accurate.
- Generate `beatFrames` and word timings once with `@remotion/media-utils` `getAudioData()` + an offline transcription, and commit them into the reel JSON. Do not transcribe at render time.

## 9. Real product footage (the credibility layer)
The phone and dashboard screens must show the actual app, not mockups. Record these routes at 390×844 (iPhone viewport, dark theme on) with the browser UI hidden, 30fps, and drop them in `public/screens/`:
- `attendance-students.mp4` — `/attendance/students`: pick class, mark a row, save.
- `fees-payments.mp4` — `/fees/payments`: open a student's bill, record payment, receipt appears.
- `fees-online.mp4` — `/fees/online`: the UPI / reminders tabs.
- `marks-entry.mp4` — `/result/marks`: numbers filling a grid.
- `report-cards.mp4` — `/result/report-cards`.
- `parent-portal.mp4` — `/parent-portal`: attendance + result cards on a parent's phone.
- `followups.mp4` — `/admissions/follow-up`.
- `dashboard.mp4` — `/dashboard`: the stat tiles.
Scale each clip 1.6× inside the phone screen and crop — on a 1080-wide canvas, real UI at 1× is unreadable. Blur/replace any real student name or phone number before recording.

## 10. Deliverables
```
src/Root.tsx            compositions, one per reel
src/Reel.tsx            beat dispatcher
src/anim.ts             springs, easing, emotion→motion table
src/theme.ts            colour + type tokens
src/scenes/*.tsx        the 12 scenes above
src/three/*.tsx         Phone3D, RegisterStack3D, Dashboard3D, lights rig
src/captions/Captions.tsx  word-by-word burned captions, Devanagari-safe
scripts/reel01.json ... reel05.json
public/{vo,music,sfx,screens,logo.png}
```
Render: `npx remotion render Reel01-Attendance out/reel01.mp4 --codec=h264 --crf=18 --props=scripts/reel01.json`
Also expose `npm run studio` and keep every reel previewable in Remotion Studio with its real audio.

## 11. Acceptance checks before you call it done
1. Frame 0 shows the hook headline, fully laid out, in Devanagari, inside the safe zone.
2. No text within 420px of the bottom edge or 120px of the top.
3. Muted playback still communicates the whole message (captions + headlines alone).
4. Each beat's cut rhythm matches its emotion row in §7.
5. The register→particles→phone dissolve lands exactly on the VO's solution word.
6. Last frame matches frame 1 closely enough to loop without a visible jump.
7. `npx remotion render` produces the same bytes twice (determinism — no randomness leaked in).

---PROMPT END---
