import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { staticFile, Track } from "remotion";
import "./font";
import { OB01Problem } from "./scenes/ob/OB01Problem";
import { OB02Turn } from "./scenes/ob/OB02Turn";
import { OB03InviteInfo } from "./scenes/ob/OB03InviteInfo";
import { OB04BankDocuments } from "./scenes/ob/OB04BankDocuments";
import { OB05SalaryStructure } from "./scenes/ob/OB05SalaryStructure";
import { OB06DayOne } from "./scenes/ob/OB06DayOne";
import { OB07CTA } from "./scenes/ob/OB07CTA";
import { TRANSITION_FRAMES } from "./theme";

export const OnboardedBeforeDayOne: React.FC = () => {
  return (
    <>
      <TransitionSeries>
        {/* SCENE 1 — THE PROBLEM (0:00 - 0:14 = 420 frames) -> Hard cut to Scene 2 */}
        <TransitionSeries.Sequence name="Scene 1: The Problem" durationInFrames={420}>
          <OB01Problem name="The Problem" style={{ backgroundColor: "#E5E7EB" }} />
        </TransitionSeries.Sequence>

        {/* SCENE 2 — THE TURN (0:14 - 0:20 = 180 frames) -> Seamless anchor into Scene 3 */}
        <TransitionSeries.Sequence name="Scene 2: The Turn" durationInFrames={180}>
          <OB02Turn name="The Turn" style={{ backgroundColor: "#F3FBF7" }} />
        </TransitionSeries.Sequence>

        {/* SCENE 3 — INVITE & INFO (0:20 - 0:32 = 360 frames) -> Card stays locked at center */}
        <TransitionSeries.Sequence name="Scene 3: Invite & Info" durationInFrames={360}>
          <OB03InviteInfo name="Invite & Info" style={{ backgroundColor: "#F3FBF7" }} />
        </TransitionSeries.Sequence>

        {/* SCENE 4 — BANK & DOCUMENTS (0:32 - 0:50 = 540 frames) -> Card stays locked at center */}
        <TransitionSeries.Sequence name="Scene 4: Bank & Documents" durationInFrames={540}>
          <OB04BankDocuments name="Bank & Documents" style={{ backgroundColor: "#F3FBF7" }} />
        </TransitionSeries.Sequence>

        {/* SCENE 5 — SALARY & STRUCTURE (0:50 - 1:04 = 420 net + 12 fade = 432 frames) */}
        <TransitionSeries.Sequence
          name="Scene 5: Salary & Structure"
          durationInFrames={420 + TRANSITION_FRAMES}
        >
          <OB05SalaryStructure name="Salary & Structure" style={{ backgroundColor: "#F3FBF7" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* SCENE 6 — DAY ONE (1:04 - 1:20 = 480 net + 12 fade = 492 frames) */}
        <TransitionSeries.Sequence
          name="Scene 6: Day One"
          durationInFrames={480 + TRANSITION_FRAMES}
        >
          <OB06DayOne name="Day One" style={{ backgroundColor: "#F3FBF7" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* SCENE 7 — CTA (1:20 - 1:30 = 300 frames, total = 2700 frames / 90s) */}
        <TransitionSeries.Sequence name="Scene 7: CTA" durationInFrames={300}>
          <OB07CTA name="CTA" style={{ backgroundColor: "#1C4E39" }} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Primary Voiceover Track (59.01s MP3 sliced cleanly across 90s timeline at natural pauses) */}
      <Track name="Voiceover">
        <Audio
          name="VO Scene 1: Problem"
          src={staticFile("audio/employee-day-one-vo.mp3")}
          from={12}
          trimBefore={0}
          durationInFrames={382}
          volume={1}
        />
        <Audio
          name="VO Scene 2: Turn"
          src={staticFile("audio/employee-day-one-vo.mp3")}
          from={434}
          trimBefore={382}
          durationInFrames={120}
          volume={1}
        />
        <Audio
          name="VO Scene 3: Invite & Info"
          src={staticFile("audio/employee-day-one-vo.mp3")}
          from={606}
          trimBefore={502}
          durationInFrames={236}
          volume={1}
        />
        <Audio
          name="VO Scene 4A: Bank to Payroll"
          src={staticFile("audio/employee-day-one-vo.mp3")}
          from={966}
          trimBefore={738}
          durationInFrames={124}
          volume={1}
        />
        <Audio
          name="VO Scene 4B: Documents & Review"
          src={staticFile("audio/employee-day-one-vo.mp3")}
          from={1140}
          trimBefore={862}
          durationInFrames={149}
          volume={1}
        />
        <Audio
          name="VO Scene 5: Salary & Structure"
          src={staticFile("audio/employee-day-one-vo.mp3")}
          from={1520}
          trimBefore={1011}
          durationInFrames={277}
          volume={1}
        />
        <Audio
          name="VO Scene 6: Day One"
          src={staticFile("audio/employee-day-one-vo.mp3")}
          from={1975}
          trimBefore={1288}
          durationInFrames={226}
          volume={1}
        />
        <Audio
          name="VO Scene 7: CTA"
          src={staticFile("audio/employee-day-one-vo.mp3")}
          from={2412}
          trimBefore={1514}
          durationInFrames={257}
          volume={1}
        />
      </Track>

      {/* Scene 1 Ambience: Sour bed + ticking clock before hard cut */}
      <Track name="Scene 1 Ambience">
        <Audio
          name="Act 1 sour music"
          src={staticFile("audio/fd-act1-sour.wav")}
          from={0}
          durationInFrames={170}
          volume={0.18}
        />
        <Audio
          name="Day 1-7 ticking clock"
          src={staticFile("audio/clock-tick.wav")}
          from={296}
          durationInFrames={120}
          volume={0.22}
        />
      </Track>

      {/* Bright TrueTym Groove (drops in at Scene 2 Turn, ducked cleanly under VO) */}
      <Track name="Music">
        <Audio
          name="TrueTym Onboarding Groove"
          src={staticFile("audio/oe-music-83s.wav")}
          from={434}
          durationInFrames={2266}
          volume={0.18}
        />
      </Track>

      {/* Sound Effects Track (strictly non-overlapping) */}
      <Track name="Sound Effects">
        <Audio name="Printed forms thud" src={staticFile("audio/ob-paper-thud.wav")} from={116} durationInFrames={12} volume={0.55} />
        <Audio name="Photocopier drone" src={staticFile("audio/ob-photocopier-drone.wav")} from={154} durationInFrames={52} volume={0.28} />
        <Audio name="WhatsApp passbook ping" src={staticFile("audio/ping.wav")} from={212} durationInFrames={20} volume={0.34} />
        <Audio name="Filing cabinet slam" src={staticFile("audio/ob-cabinet-slam.wav")} from={288} durationInFrames={18} volume={0.55} />
        <Audio name="Calendar flip Day 1-7" src={staticFile("audio/page-turn.wav")} from={322} durationInFrames={24} volume={0.36} />

        <Audio name="Series whoosh (Scene 2)" src={staticFile("audio/whoosh.wav")} from={422} durationInFrames={24} volume={0.58} />

        <Audio name="Priya clicks Invite" src={staticFile("audio/click.wav")} from={624} durationInFrames={18} volume={0.42} />
        <Audio name="Arjun taps Invite" src={staticFile("audio/click.wav")} from={686} durationInFrames={18} volume={0.38} />
        <Audio name="Basic Info snap" src={staticFile("audio/switch.wav")} from={750} durationInFrames={18} volume={0.36} />
        <Audio name="Employment Info snap" src={staticFile("audio/switch.wav")} from={820} durationInFrames={18} volume={0.36} />
        <Audio name="Gov IDs snap" src={staticFile("audio/switch.wav")} from={890} durationInFrames={18} volume={0.38} />

        <Audio name="Bank A/C saved" src={staticFile("audio/switch.wav")} from={1016} durationInFrames={18} volume={0.36} />
        <Audio name="Camera capture 1" src={staticFile("audio/click.wav")} from={1162} durationInFrames={16} volume={0.35} />
        <Audio name="Camera capture 2" src={staticFile("audio/click.wav")} from={1180} durationInFrames={16} volume={0.35} />
        <Audio name="Camera capture 3" src={staticFile("audio/click.wav")} from={1198} durationInFrames={16} volume={0.35} />
        <Audio name="Offer approved swipe" src={staticFile("audio/switch.wav")} from={1262} durationInFrames={18} volume={0.38} />
        <Audio name="Confirmation approved swipe" src={staticFile("audio/switch.wav")} from={1324} durationInFrames={18} volume={0.38} />
        <Audio name="ID sent back swipe" src={staticFile("audio/whip.wav")} from={1396} durationInFrames={20} volume={0.4} />

        <Audio name="Take-home settled" src={staticFile("audio/oe-button-thunk.wav")} from={1674} durationInFrames={20} volume={0.65} />
        <Audio name="Shift chip drop" src={staticFile("audio/switch.wav")} from={1722} durationInFrames={18} volume={0.36} />
        <Audio name="Leave policy chip drop" src={staticFile("audio/switch.wav")} from={1752} durationInFrames={18} volume={0.36} />
        <Audio name="Ready card flip" src={staticFile("audio/page-turn.wav")} from={1828} durationInFrames={24} volume={0.44} />

        <Audio name="Arjun punch-in tap" src={staticFile("audio/click.wav")} from={2028} durationInFrames={18} volume={0.44} />
        <Audio name="Roster flip Present" src={staticFile("audio/switch.wav")} from={2286} durationInFrames={18} volume={0.4} />
        <Audio name="Day 1 stamp" src={staticFile("audio/oe-button-thunk.wav")} from={2330} durationInFrames={22} volume={0.75} />

        <Audio name="End card wall collapse" src={staticFile("audio/whoosh.wav")} from={2492} durationInFrames={26} volume={0.46} />
      </Track>

      {/* Chimes Track */}
      <Track name="Chimes">
        <Audio name="Profile card open chime" src={staticFile("audio/ding.wav")} from={462} durationInFrames={42} volume={0.32} />
        <Audio name="Payroll sync chime" src={staticFile("audio/ding.wav")} from={1076} durationInFrames={42} volume={0.34} />
        <Audio name="100% completion chime" src={staticFile("audio/ding.wav")} from={1812} durationInFrames={42} volume={0.42} />
        <Audio name="Punch-in verified chime" src={staticFile("audio/ding.wav")} from={2032} durationInFrames={42} volume={0.34} />
        <Audio name="Roster active chime" src={staticFile("audio/ding.wav")} from={2290} durationInFrames={42} volume={0.34} />
        <Audio name="End lockup chime" src={staticFile("audio/ding.wav")} from={2528} durationInFrames={58} volume={0.36} />
      </Track>
    </>
  );
};
