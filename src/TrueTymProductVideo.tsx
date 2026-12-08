import React from "react";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { staticFile, Track } from "remotion";
import "./font";
import { Scene1Chaos } from "./scenes/Scene1Chaos";
import { Scene2Turn } from "./scenes/Scene2Turn";
import { Scene3Attendance } from "./scenes/Scene3Attendance";
import { Scene4Shifts } from "./scenes/Scene4Shifts";
import { Scene5Leave } from "./scenes/Scene5Leave";
import { Scene6Payroll } from "./scenes/Scene6Payroll";
import { Scene7Insight } from "./scenes/Scene7Insight";
import { Scene8CTA } from "./scenes/Scene8CTA";
import { TRANSITION_FRAMES } from "./theme";

export const TrueTymProductVideo: React.FC = () => {
  return (
    <>
      <TransitionSeries>
        {/* 0:00.0 - 0:08.6 (258 frames) -> Hard cut to Scene 2 */}
        <TransitionSeries.Sequence name="Scene 1: The Chaos" durationInFrames={258}>
          <Scene1Chaos
            name="The Chaos"
            style={{ backgroundColor: "#F6FAF7" }}
          />
        </TransitionSeries.Sequence>

        {/* 0:08.6 - 0:12.6 (120 net frames + 12 transition overlap = 132) */}
        <TransitionSeries.Sequence
          name="Scene 2: The Turn"
          durationInFrames={120 + TRANSITION_FRAMES}
        >
          <Scene2Turn
            name="The Turn"
            style={{ backgroundColor: "#FFFFFF" }}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* 0:12.6 - 0:18.47 (176 net frames + 12 transition overlap = 188) */}
        <TransitionSeries.Sequence
          name="Scene 3: Attendance"
          durationInFrames={176 + TRANSITION_FRAMES}
        >
          <Scene3Attendance
            name="Attendance"
            style={{ backgroundColor: "#F3FBF7" }}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* 0:18.47 - 0:25.93 (224 net frames + 12 transition overlap = 236) */}
        <TransitionSeries.Sequence
          name="Scene 4: Shifts & Rosters"
          durationInFrames={224 + TRANSITION_FRAMES}
        >
          <Scene4Shifts
            name="Shifts & Rosters"
            style={{ backgroundColor: "#FFFFFF" }}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* 0:25.93 - 0:30.2 (128 net frames + 12 transition overlap = 140) */}
        <TransitionSeries.Sequence
          name="Scene 5: Leave"
          durationInFrames={128 + TRANSITION_FRAMES}
        >
          <Scene5Leave
            name="Leave & Holidays"
            style={{ backgroundColor: "#F3FBF7" }}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* 0:30.2 - 0:37.33 (214 net frames + 12 transition overlap = 226) */}
        <TransitionSeries.Sequence
          name="Scene 6: Payroll"
          durationInFrames={214 + TRANSITION_FRAMES}
        >
          <Scene6Payroll
            name="Payroll"
            style={{ backgroundColor: "#FFFFFF" }}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* 0:37.33 - 0:43.73 (192 net frames + 12 transition overlap = 204) */}
        <TransitionSeries.Sequence
          name="Scene 7: Insight"
          durationInFrames={192 + TRANSITION_FRAMES}
        >
          <Scene7Insight
            name="Insight"
            style={{ backgroundColor: "#F3FBF7" }}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        {/* 0:43.73 - 0:54.0 (308 frames: VO ends at 49.32s + 4.68s clean CTA hold) */}
        <TransitionSeries.Sequence name="Scene 8: CTA" durationInFrames={308}>
          <Scene8CTA
            name="CTA"
            style={{ backgroundColor: "#1C4E39" }}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Primary Voiceover Track (49.32s MP3) */}
      <Track name="Voiceover">
        <Audio
          name="Truetym Voiceover"
          src={staticFile("audio/voiceover.mp3")}
          from={0}
          volume={1}
        />
      </Track>

      {/* Background Music Track (drops in at Scene 2, ducked cleanly under VO) */}
      <Track name="Music">
        <Audio
          name="TrueTym Groove"
          src={staticFile("audio/bg-music.wav")}
          from={260}
          durationInFrames={1360}
          volume={0.18}
        />
      </Track>

      {/* Clock Ambience Track (Scene 1 only, cuts sharply at 256 before hard cut) */}
      <Track name="Clock Ambience">
        <Audio
          name="Clock ticking"
          src={staticFile("audio/clock-tick.wav")}
          from={0}
          durationInFrames={256}
          volume={0.22}
        />
      </Track>

      {/* Sound Effects Track (non-overlapping foley & UI hits) */}
      <Track name="Sound Effects">
        <Audio
          name="Paper rustle"
          src={staticFile("audio/page-turn.wav")}
          from={10}
          durationInFrames={28}
          volume={0.45}
        />
        <Audio
          name="Chat ping 1"
          src={staticFile("audio/ping.wav")}
          from={48}
          durationInFrames={22}
          volume={0.35}
        />
        <Audio
          name="Chat ping 2"
          src={staticFile("audio/ping.wav")}
          from={76}
          durationInFrames={22}
          volume={0.38}
        />
        <Audio
          name="Whiteboard drop"
          src={staticFile("audio/whip.wav")}
          from={105}
          durationInFrames={24}
          volume={0.38}
        />
        <Audio
          name="Spreadsheet error"
          src={staticFile("audio/switch.wav")}
          from={158}
          durationInFrames={24}
          volume={0.42}
        />
        <Audio
          name="Clean whoosh"
          src={staticFile("audio/whoosh.wav")}
          from={259}
          durationInFrames={28}
          volume={0.62}
        />
        <Audio
          name="Punch tap"
          src={staticFile("audio/click.wav")}
          from={412}
          durationInFrames={20}
          volume={0.5}
        />
        <Audio
          name="Approve 1"
          src={staticFile("audio/switch.wav")}
          from={814}
          durationInFrames={20}
          volume={0.38}
        />
        <Audio
          name="Approve 2"
          src={staticFile("audio/switch.wav")}
          from={846}
          durationInFrames={20}
          volume={0.38}
        />
        <Audio
          name="Approve 3"
          src={staticFile("audio/switch.wav")}
          from={876}
          durationInFrames={20}
          volume={0.38}
        />
        <Audio
          name="Origami fold"
          src={staticFile("audio/page-turn.wav")}
          from={1002}
          durationInFrames={28}
          volume={0.48}
        />
        <Audio
          name="End collapse whoosh"
          src={staticFile("audio/whoosh.wav")}
          from={1314}
          durationInFrames={28}
          volume={0.45}
        />
      </Track>

      {/* Chimes Track (separate so chimes can overlap foley cleanly) */}
      <Track name="Chimes">
        <Audio
          name="Platform chime"
          src={staticFile("audio/ding.wav")}
          from={292}
          durationInFrames={45}
          volume={0.35}
        />
        <Audio
          name="Punch confirmed"
          src={staticFile("audio/ding.wav")}
          from={414}
          durationInFrames={36}
          volume={0.32}
        />
        <Audio
          name="Swap stamp"
          src={staticFile("audio/ding.wav")}
          from={706}
          durationInFrames={40}
          volume={0.38}
        />
        <Audio
          name="Payroll locked"
          src={staticFile("audio/ding.wav")}
          from={1072}
          durationInFrames={45}
          volume={0.42}
        />
        <Audio
          name="End lockup chime"
          src={staticFile("audio/ding.wav")}
          from={1424}
          durationInFrames={60}
          volume={0.35}
        />
      </Track>
    </>
  );
};
