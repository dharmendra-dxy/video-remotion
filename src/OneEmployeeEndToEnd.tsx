import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { staticFile, Track } from "remotion";
import "./font";
import { OE1Questions } from "./scenes/oe/OE1Questions";
import { OE2DayOne } from "./scenes/oe/OE2DayOne";
import { OE3PunchIn } from "./scenes/oe/OE3PunchIn";
import { OE4ShiftsRoster } from "./scenes/oe/OE4ShiftsRoster";
import { OE5LeaveHolidays } from "./scenes/oe/OE5LeaveHolidays";
import { OE6TimesheetsOvertime } from "./scenes/oe/OE6TimesheetsOvertime";
import { OE7Payday } from "./scenes/oe/OE7Payday";
import { OE8WholeRecord } from "./scenes/oe/OE8WholeRecord";
import { OE9CTA } from "./scenes/oe/OE9CTA";
import { TRANSITION_FRAMES } from "./theme";

export const OneEmployeeEndToEnd: React.FC = () => {
  return (
    <>
      <TransitionSeries>
        {/* 0:00.0 - 0:10.0 (300 frames) -> Hard cut to vacuum into spine */}
        <TransitionSeries.Sequence name="Scene 1: The Questions" durationInFrames={300}>
          <OE1Questions name="The Questions" style={{ backgroundColor: "#FFFFFF" }} />
        </TransitionSeries.Sequence>

        {/* 0:10.0 - 0:18.93 (268 net + 12 transition = 280) */}
        <TransitionSeries.Sequence
          name="Scene 2: Day One"
          durationInFrames={268 + TRANSITION_FRAMES}
        >
          <OE2DayOne name="Day One" style={{ backgroundColor: "#FFFFFF" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* 0:18.93 - 0:28.43 (285 net + 12 transition = 297) */}
        <TransitionSeries.Sequence
          name="Scene 3: Punch-In"
          durationInFrames={285 + TRANSITION_FRAMES}
        >
          <OE3PunchIn name="Punch-In" style={{ backgroundColor: "#F3FBF7" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* 0:28.43 - 0:39.73 (339 net + 12 transition = 351) */}
        <TransitionSeries.Sequence
          name="Scene 4: Shifts & Roster"
          durationInFrames={339 + TRANSITION_FRAMES}
        >
          <OE4ShiftsRoster name="Shifts & Roster" style={{ backgroundColor: "#FFFFFF" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* 0:39.73 - 0:50.30 (317 net + 12 transition = 329) */}
        <TransitionSeries.Sequence
          name="Scene 5: Leave & Holidays"
          durationInFrames={317 + TRANSITION_FRAMES}
        >
          <OE5LeaveHolidays name="Leave & Holidays" style={{ backgroundColor: "#F3FBF7" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* 0:50.30 - 0:58.97 (260 net + 12 transition = 272) */}
        <TransitionSeries.Sequence
          name="Scene 6: Timesheets & Overtime"
          durationInFrames={260 + TRANSITION_FRAMES}
        >
          <OE6TimesheetsOvertime
            name="Timesheets & Overtime"
            style={{ backgroundColor: "#FFFFFF" }}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* 0:58.97 - 1:09.93 (329 net + 12 transition = 341) */}
        <TransitionSeries.Sequence
          name="Scene 7: Payday"
          durationInFrames={329 + TRANSITION_FRAMES}
        >
          <OE7Payday name="Payday" style={{ backgroundColor: "#FFFFFF" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* 1:09.93 - 1:18.93 (270 net + 12 transition = 282) */}
        <TransitionSeries.Sequence
          name="Scene 8: The Whole Record"
          durationInFrames={270 + TRANSITION_FRAMES}
        >
          <OE8WholeRecord name="The Whole Record" style={{ backgroundColor: "#F3FBF7" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* 1:18.93 - 1:33.00 (422 frames: VO finishes at 88.11s + 4.89s CTA hold) */}
        <TransitionSeries.Sequence name="Scene 9: CTA" durationInFrames={422}>
          <OE9CTA name="CTA" style={{ backgroundColor: "#1C4E39" }} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Primary Voiceover Track (88.11s MP3) */}
      <Track name="Voiceover">
        <Audio
          name="One Employee Voiceover"
          src={staticFile("audio/one-employee-vo.mp3")}
          from={0}
          volume={1}
        />
      </Track>

      {/* Scene 1 Sparse Piano (0:00 - 0:10, ducked cleanly under VO) */}
      <Track name="Piano">
        <Audio
          name="Sparse Piano"
          src={staticFile("audio/oe-sparse-piano.wav")}
          from={0}
          durationInFrames={298}
          volume={0.28}
        />
      </Track>

      {/* Main Music Track (0:10 - 1:33, lifts at Scene 7 Payday, ducked cleanly under VO) */}
      <Track name="Music">
        <Audio
          name="TrueTym Journey Groove"
          src={staticFile("audio/oe-music-83s.wav")}
          from={300}
          durationInFrames={2490}
          volume={0.18}
        />
      </Track>

      {/* Foley & Snap Accents (strictly non-overlapping) */}
      <Track name="Sound Effects">
        <Audio name="Bubble pop 1" src={staticFile("audio/ping.wav")} from={102} durationInFrames={22} volume={0.28} />
        <Audio name="Bubble pop 2" src={staticFile("audio/ping.wav")} from={140} durationInFrames={22} volume={0.3} />
        <Audio name="Bubble pop 3" src={staticFile("audio/ping.wav")} from={174} durationInFrames={22} volume={0.32} />
        <Audio name="Bubble pop 4" src={staticFile("audio/ping.wav")} from={208} durationInFrames={22} volume={0.32} />
        <Audio name="Bubble pop 5" src={staticFile("audio/ping.wav")} from={234} durationInFrames={22} volume={0.34} />
        <Audio name="Bubble pop 6" src={staticFile("audio/ping.wav")} from={258} durationInFrames={22} volume={0.34} />

        <Audio name="Noise clears whoosh" src={staticFile("audio/whoosh.wav")} from={301} durationInFrames={28} volume={0.5} />
        <Audio name="Snap 1 Profile" src={staticFile("audio/switch.wav")} from={405} durationInFrames={20} volume={0.35} />
        <Audio name="Snap 2 Documents" src={staticFile("audio/switch.wav")} from={438} durationInFrames={20} volume={0.35} />
        <Audio name="Snap 3 Shift" src={staticFile("audio/switch.wav")} from={470} durationInFrames={20} volume={0.35} />
        <Audio name="Snap 4 Leave policy" src={staticFile("audio/switch.wav")} from={504} durationInFrames={20} volume={0.38} />

        <Audio name="Punch tap" src={staticFile("audio/click.wav")} from={598} durationInFrames={20} volume={0.42} />
        <Audio name="Smart Shift stamp" src={staticFile("audio/switch.wav")} from={1031} durationInFrames={24} volume={0.36} />
        <Audio name="Leave approve" src={staticFile("audio/switch.wav")} from={1344} durationInFrames={20} volume={0.36} />
        <Audio name="Overtime rule drop" src={staticFile("audio/whip.wav")} from={1681} durationInFrames={24} volume={0.4} />
        <Audio name="Payday origami" src={staticFile("audio/page-turn.wav")} from={1815} durationInFrames={28} volume={0.42} />
        <Audio name="Run payroll press (Hero accent)" src={staticFile("audio/oe-button-thunk.wav")} from={1983} durationInFrames={30} volume={0.95} />
        <Audio name="Offboarding complete" src={staticFile("audio/switch.wav")} from={2242} durationInFrames={22} volume={0.36} />
        <Audio name="End collapse whoosh" src={staticFile("audio/whoosh.wav")} from={2370} durationInFrames={28} volume={0.42} />
      </Track>

      {/* Chimes Track */}
      <Track name="Chimes">
        <Audio name="Punch verified chime" src={staticFile("audio/ding.wav")} from={600} durationInFrames={40} volume={0.3} />
        <Audio name="Swap approved chime" src={staticFile("audio/ding.wav")} from={1119} durationInFrames={40} volume={0.32} />
        <Audio name="Holiday deduction drop" src={staticFile("audio/ding.wav")} from={1434} durationInFrames={40} volume={0.34} />
        <Audio name="Payday total locked" src={staticFile("audio/ding.wav")} from={2047} durationInFrames={44} volume={0.48} />
        <Audio name="End lockup chime" src={staticFile("audio/ding.wav")} from={2418} durationInFrames={60} volume={0.34} />
      </Track>
    </>
  );
};
