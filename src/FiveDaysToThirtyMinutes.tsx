import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { staticFile, Track } from "remotion";
import "./font";
import { FD01Hook } from "./scenes/fd/FD01Hook";
import { FD02Attendance } from "./scenes/fd/FD02Attendance";
import { FD03LeaveLOP } from "./scenes/fd/FD03LeaveLOP";
import { FD04OvertimeStatutory } from "./scenes/fd/FD04OvertimeStatutory";
import { FD05PayslipsRedo } from "./scenes/fd/FD05PayslipsRedo";
import { FD06TheCost } from "./scenes/fd/FD06TheCost";
import { FD07TheCut } from "./scenes/fd/FD07TheCut";
import { FD08Initiate } from "./scenes/fd/FD08Initiate";
import { FD09Review } from "./scenes/fd/FD09Review";
import { FD10RunPayroll } from "./scenes/fd/FD10RunPayroll";
import { FD11Payslips } from "./scenes/fd/FD11Payslips";
import { FD12ThePayoff } from "./scenes/fd/FD12ThePayoff";
import { FD13CTA } from "./scenes/fd/FD13CTA";
import { TRANSITION_FRAMES } from "./theme";

export const FiveDaysToThirtyMinutes: React.FC = () => {
  return (
    <>
      <TransitionSeries>
        {/* ACT 1 — THE MANUAL MONTH (0:00.00 - 0:44.83 = 1345 frames) */}
        <TransitionSeries.Sequence name="Scene 1: Hook" durationInFrames={172}>
          <FD01Hook name="Hook" style={{ backgroundColor: "#F8FAFC" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence name="Scene 2: Attendance" durationInFrames={212}>
          <FD02Attendance name="Attendance" style={{ backgroundColor: "#E5E7EB" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence name="Scene 3: Leave & LOP" durationInFrames={254}>
          <FD03LeaveLOP name="Leave & LOP" style={{ backgroundColor: "#E5E7EB" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence name="Scene 4: Overtime & Statutory" durationInFrames={311}>
          <FD04OvertimeStatutory
            name="Overtime & Statutory"
            style={{ backgroundColor: "#E5E7EB" }}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence name="Scene 5: Payslips & Redo" durationInFrames={277}>
          <FD05PayslipsRedo name="Payslips & Redo" style={{ backgroundColor: "#1E242B" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence name="Scene 6: The Cost" durationInFrames={119}>
          <FD06TheCost name="The Cost" style={{ backgroundColor: "#1E242B" }} />
        </TransitionSeries.Sequence>

        {/* ONE HARD CUT (no cross-dissolve) AT 44.83s / frame 1345 -> ACT 2 */}
        <TransitionSeries.Sequence
          name="Scene 7: The Cut"
          durationInFrames={86 + TRANSITION_FRAMES}
        >
          <FD07TheCut name="The Cut" style={{ backgroundColor: "#FFFFFF" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="Scene 8: Step 1 Initiate"
          durationInFrames={264 + TRANSITION_FRAMES}
        >
          <FD08Initiate name="Step 1: Initiate" style={{ backgroundColor: "#FFFFFF" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="Scene 9: Step 2 Review"
          durationInFrames={331 + TRANSITION_FRAMES}
        >
          <FD09Review name="Step 2: Review" style={{ backgroundColor: "#F3FBF7" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="Scene 10: Step 3 Run"
          durationInFrames={242 + TRANSITION_FRAMES}
        >
          <FD10RunPayroll name="Step 3: Run" style={{ backgroundColor: "#FFFFFF" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="Scene 11: Step 4 Payslips"
          durationInFrames={181 + TRANSITION_FRAMES}
        >
          <FD11Payslips name="Step 4: Payslips" style={{ backgroundColor: "#F3FBF7" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence
          name="Scene 12: The Payoff"
          durationInFrames={178 + TRANSITION_FRAMES}
        >
          <FD12ThePayoff name="The Payoff" style={{ backgroundColor: "#FFFFFF" }} />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence name="Scene 13: CTA" durationInFrames={313}>
          <FD13CTA name="CTA" style={{ backgroundColor: "#1C4E39" }} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Primary Voiceover Track (92.68s MP3) */}
      <Track name="Voiceover">
        <Audio
          name="Five Days Voiceover"
          src={staticFile("audio/five-days-vo.mp3")}
          from={0}
          volume={1}
        />
      </Track>

      {/* Scene 1 Souring Music (0:00 - 5.7s, ducked cleanly under VO) */}
      <Track name="Act 1 Sour">
        <Audio
          name="Pleasant-to-sour music"
          src={staticFile("audio/fd-act1-sour.wav")}
          from={0}
          durationInFrames={170}
          volume={0.26}
        />
      </Track>

      {/* Act 1 Ticking Clock (5.73s - 44.6s, cuts sharply before 1345 hard cut) */}
      <Track name="Act 1 Clock">
        <Audio
          name="Act 1 ticking clock"
          src={staticFile("audio/fd-clock-48s.wav")}
          from={172}
          durationInFrames={1166}
          volume={0.2}
        />
      </Track>

      {/* Act 2 Bright Music (restarts after quarter-beat silence at 45.0s, ducked under VO) */}
      <Track name="Act 2 Music">
        <Audio
          name="Act 2 Bright TrueTym"
          src={staticFile("audio/fd-act2-bright.wav")}
          from={1350}
          durationInFrames={1590}
          volume={0.18}
        />
      </Track>

      {/* Sound Effects Track (strictly non-overlapping) */}
      <Track name="Sound Effects">
        <Audio name="Receipt unroll" src={staticFile("audio/page-turn.wav")} from={184} durationInFrames={28} volume={0.42} />
        <Audio name="Sticky note" src={staticFile("audio/switch.wav")} from={328} durationInFrames={20} volume={0.36} />

        <Audio name="Leave tray 1" src={staticFile("audio/ping.wav")} from={398} durationInFrames={20} volume={0.3} />
        <Audio name="Leave tray 2" src={staticFile("audio/ping.wav")} from={420} durationInFrames={20} volume={0.32} />
        <Audio name="Leave tray 3" src={staticFile("audio/ping.wav")} from={442} durationInFrames={20} volume={0.34} />
        <Audio name="Leave tray 4" src={staticFile("audio/ping.wav")} from={464} durationInFrames={20} volume={0.36} />

        <Audio name="Keyboard clatter" src={staticFile("audio/fd-keyboard-clatter.wav")} from={730} durationInFrames={150} volume={0.35} />
        <Audio name="Harsh #REF! beep" src={staticFile("audio/fd-error-beep.wav")} from={883} durationInFrames={16} volume={0.58} />

        <Audio name="Payslip tape 1" src={staticFile("audio/page-turn.wav")} from={973} durationInFrames={20} volume={0.38} />
        <Audio name="Payslip tape 2" src={staticFile("audio/page-turn.wav")} from={1001} durationInFrames={20} volume={0.38} />
        <Audio name="Fast rewind" src={staticFile("audio/fd-rewind.wav")} from={1151} durationInFrames={45} volume={0.4} />

        <Audio name="Cut whoosh" src={staticFile("audio/whoosh.wav")} from={1351} durationInFrames={28} volume={0.58} />
        <Audio name="Stream 1 Punch" src={staticFile("audio/switch.wav")} from={1459} durationInFrames={20} volume={0.34} />
        <Audio name="Stream 2 Leave" src={staticFile("audio/switch.wav")} from={1503} durationInFrames={20} volume={0.34} />
        <Audio name="Stream 3 LOP" src={staticFile("audio/switch.wav")} from={1547} durationInFrames={20} volume={0.34} />
        <Audio name="Stream 4 OT" src={staticFile("audio/switch.wav")} from={1591} durationInFrames={20} volume={0.34} />

        <Audio name="Review open" src={staticFile("audio/click.wav")} from={1800} durationInFrames={20} volume={0.38} />
        <Audio name="Audit note saved" src={staticFile("audio/switch.wav")} from={1961} durationInFrames={20} volume={0.38} />

        <Audio name="Run payroll press (Loudest)" src={staticFile("audio/oe-button-thunk.wav")} from={2066} durationInFrames={30} volume={0.95} />
        <Audio name="Employee download tap" src={staticFile("audio/click.wav")} from={2414} durationInFrames={20} volume={0.42} />
        <Audio name="End shrink whoosh" src={staticFile("audio/whoosh.wav")} from={2629} durationInFrames={28} volume={0.46} />
      </Track>

      {/* Chimes Track */}
      <Track name="Chimes">
        <Audio name="Daylight card chime" src={staticFile("audio/ding.wav")} from={1373} durationInFrames={40} volume={0.32} />
        <Audio name="Gross pay locked" src={staticFile("audio/ding.wav")} from={2194} durationInFrames={44} volume={0.52} />
        <Audio name="Self-service download chime" src={staticFile("audio/ding.wav")} from={2418} durationInFrames={40} volume={0.32} />
        <Audio name="End lockup chime" src={staticFile("audio/ding.wav")} from={2671} durationInFrames={60} volume={0.35} />
      </Track>
    </>
  );
};
