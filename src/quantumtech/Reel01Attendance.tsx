import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  Sequence,
  Track,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { breathingScale, whipProgress } from "./anim";
import { Captions } from "./captions/Captions";
import "./fonts";
import { BeatHeadline } from "./scenes/BeatHeadline";
import { FeatureChips2D } from "./scenes/FeatureChips2D";
import { FilmOverlay } from "./scenes/FilmOverlay";
import { LogoOutro } from "./scenes/LogoOutro";
import { PhoneTapOverlay2D } from "./scenes/PhoneTapOverlay2D";
import { EmptyChair2D, PaperChaos2D } from "./scenes/ProblemScenes2D";
import { REEL_01_DATA } from "./scripts/reel01";
import { QT_COLORS } from "./theme";
import { Reel3DStage } from "./three/Reel3DStage";
import type { Beat, SfxCue, TransitionKind } from "./types";

export type Reel01Props = {
  readonly title: string;
  readonly brandName: string;
  readonly platformTag: string;
  readonly durationSeconds: number;
  readonly voSrc: string;
  readonly musicSrc: string;
  readonly beats?: readonly Beat[];
  readonly sfxCues?: readonly SfxCue[];
};

const BeatTransitionWrapper: React.FC<{
  readonly kind: TransitionKind;
  readonly children: React.ReactNode;
}> = ({ kind, children }) => {
  const frame = useCurrentFrame();

  if (kind === "whipLeft" || kind === "whipRight") {
    const p = whipProgress(frame, 5);
    const dir = kind === "whipLeft" ? 1 : -1;
    const dx = dir * p * 320;
    const ghostAlpha = p * 0.35;

    return (
      <AbsoluteFill>
        {p > 0.02 && (
          <AbsoluteFill
            style={{
              translate: `${dx + dir * 28}px 0px`,
              opacity: ghostAlpha,
            }}
          >
            {children}
          </AbsoluteFill>
        )}
        <AbsoluteFill style={{ translate: `${dx}px 0px` }}>
          {children}
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (kind === "wipe") {
    const pct = interpolate(frame, [0, 6], [100, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <AbsoluteFill style={{ clipPath: `inset(0 ${pct}% 0 0)` }}>
        {children}
      </AbsoluteFill>
    );
  }

  return <AbsoluteFill>{children}</AbsoluteFill>;
};

export const Reel01Attendance: React.FC<Reel01Props> = ({
  brandName,
  platformTag,
  voSrc,
  musicSrc,
  beats = REEL_01_DATA.beats,
  sfxCues = REEL_01_DATA.sfxCues,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stageScale = breathingScale(frame);
  const currentSec = frame / fps;

  // Determine whether VO is playing for music ducking if musicSrc is provided
  const isVoActive =
    Boolean(voSrc) &&
    beats.some((b) =>
      b.captionWords.some(
        (w) => currentSec >= w.startSec - 0.1 && currentSec <= w.endSec + 0.15,
      ),
    );

  return (
    <AbsoluteFill style={{ backgroundColor: QT_COLORS.bg, overflow: "hidden" }}>
      {/* Breathing 3D + 2D Stage */}
      <AbsoluteFill style={{ scale: `${stageScale}` }}>
        {/* Persistent Deterministic 3D Stage */}
        <Reel3DStage beats={beats} />

        {/* Beat 6 soft bokeh backdrop behind Phone3D */}
        <Track name="2D Scene Layers">
          {beats.map((beat) => {
            const from = Math.round(beat.startSec * fps);
            const endFrame = Math.round(beat.endSec * fps);
            const durationInFrames = Math.max(1, endFrame - from);

            return (
              <Sequence
                key={beat.id}
                name={beat.id}
                from={from}
                durationInFrames={durationInFrames}
              >
                <BeatTransitionWrapper kind={beat.transitionIn}>
                  {beat.scene === "paperChaos" && <PaperChaos2D />}
                  {beat.scene === "emptyChair" && <EmptyChair2D />}
                  {beat.scene === "phoneTap" && <PhoneTapOverlay2D />}
                  {beat.scene === "featureOrbit" && beat.chips && (
                    <FeatureChips2D chips={beat.chips} />
                  )}
                  {beat.scene === "logoOutro" && (
                    <LogoOutro brandName={brandName} platformTag={platformTag} />
                  )}
                </BeatTransitionWrapper>
              </Sequence>
            );
          })}
        </Track>
      </AbsoluteFill>

      {/* Safe-Zone Headlines & Burned-In Captions */}
      <Track name="Headlines & Captions">
        {beats.map((beat, idx) => {
          const from = Math.round(beat.startSec * fps);
          const endFrame = Math.round(beat.endSec * fps);
          const durationInFrames = Math.max(1, endFrame - from);

          return (
            <Sequence
              key={`${beat.id}-text`}
              name={`${beat.id} text`}
              from={from}
              durationInFrames={durationInFrames}
            >
              {beat.scene !== "logoOutro" && (
                <BeatHeadline beat={beat} isFirstBeat={idx === 0} />
              )}
              <Captions beat={beat} />
            </Sequence>
          );
        })}
      </Track>

      {/* Film Grain + Vignette uniting 2D and 3D */}
      <FilmOverlay />

      {/* Optional Voiceover (empty until user provides VO audio) */}
      {voSrc ? (
        <Track name="Voiceover">
          <Audio src={staticFile(voSrc)} volume={1} />
        </Track>
      ) : null}

      {/* Optional Music Bed (ducked under VO) */}
      {musicSrc ? (
        <Track name="Music">
          <Audio
            src={staticFile(musicSrc)}
            volume={isVoActive ? 0.12 : 0.35}
          />
        </Track>
      ) : null}

      {/* Frame-accurate SFX Cues */}
      <Track name="SFX">
        {sfxCues.map((cue, idx) => {
          const from = Math.round(cue.atSec * fps);
          const nextCue = sfxCues[idx + 1];
          const nextFrom = nextCue ? Math.round(nextCue.atSec * fps) : Infinity;
          const rawDuration = Math.max(1, Math.round(cue.durationSec * fps));
          const durationInFrames = Math.max(1, Math.min(rawDuration, nextFrom - from));

          return (
            <Sequence
              key={cue.id}
              name={cue.id}
              from={from}
              durationInFrames={durationInFrames}
            >
              <Audio src={staticFile(cue.src)} volume={cue.volume} />
            </Sequence>
          );
        })}
      </Track>
    </AbsoluteFill>
  );
};
