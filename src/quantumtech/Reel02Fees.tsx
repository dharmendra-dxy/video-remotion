import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  Sequence,
  Track,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { breathingScale } from "./anim";
import { Captions } from "./captions/Captions";
import "./fonts";
import { BeatHeadline } from "./scenes/BeatHeadline";
import { BeatTransitionWrapper } from "./scenes/BeatTransitionWrapper";
import { LostReceipt2D, ThreePiles2D } from "./scenes/FeesProblemScenes2D";
import {
  FeesDashboard2D,
  FeesFeatureOverlay2D,
  QrFlowOverlay2D,
} from "./scenes/FeesSolutionScenes2D";
import { FilmOverlay } from "./scenes/FilmOverlay";
import { LogoOutro } from "./scenes/LogoOutro";
import { REEL_02_DATA } from "./scripts/reel02";
import { applyHookToBeats } from "./scripts/hooks";
import { QT_BLUE_COLORS } from "./theme";
import { Reel02_3DStage } from "./three/Reel02_3DStage";
import type { Beat, HookId, SfxCue } from "./types";

export type Reel02Props = {
  readonly title: string;
  readonly brandName: string;
  readonly platformTag: string;
  readonly durationSeconds: number;
  readonly voSrc: string;
  readonly musicSrc: string;
  readonly hookId?: HookId;
  readonly beats?: readonly Beat[];
  readonly sfxCues?: readonly SfxCue[];
};

export const Reel02Fees: React.FC<Reel02Props> = ({
  brandName,
  platformTag,
  voSrc,
  musicSrc,
  hookId = "default",
  beats: rawBeats = REEL_02_DATA.beats,
  sfxCues = REEL_02_DATA.sfxCues,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stageScale = breathingScale(frame);
  const currentSec = frame / fps;
  const beats = applyHookToBeats(rawBeats, hookId);

  // Determine whether VO is playing for music ducking if musicSrc & voSrc are provided
  const isVoActive =
    Boolean(voSrc) &&
    beats.some((b) =>
      b.captionWords.some(
        (w) => currentSec >= w.startSec - 0.1 && currentSec <= w.endSec + 0.15,
      ),
    );

  return (
    <AbsoluteFill
      style={{ backgroundColor: QT_BLUE_COLORS.bg, overflow: "hidden" }}
    >
      {/* Breathing 3D + 2D Stage */}
      <AbsoluteFill style={{ scale: `${stageScale}` }}>
        {/* Deterministic White & Blue 3D Stage */}
        <Reel02_3DStage beats={beats} />

        {/* 2D Scene & Overlay Layers */}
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
                  {beat.scene === "threePiles" && <ThreePiles2D />}
                  {beat.scene === "lostReceipt" && <LostReceipt2D />}
                  {beat.scene === "feesPhone" && beat.chips && (
                    <FeesFeatureOverlay2D chips={beat.chips} />
                  )}
                  {beat.scene === "qrDirectFlow" && <QrFlowOverlay2D />}
                  {beat.scene === "feesDashboard" && <FeesDashboard2D />}
                  {beat.scene === "logoOutro" && (
                    <LogoOutro
                      brandName={brandName}
                      platformTag={platformTag}
                      tagline="फीस का हिसाब अब रजिस्टर में नहीं, आपकी जेब में"
                      variant="whiteBlue"
                    />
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
                <BeatHeadline
                  beat={beat}
                  isFirstBeat={idx === 0}
                  variant="whiteBlue"
                />
              )}
              <Captions beat={beat} variant="whiteBlue" />
            </Sequence>
          );
        })}
      </Track>

      {/* Subtle light film grain + soft blue vignette uniting 2D and 3D */}
      <FilmOverlay variant="whiteBlue" />

      {/* Optional Voiceover (user will supply later) */}
      {voSrc ? (
        <Track name="Voiceover">
          <Audio src={staticFile(voSrc)} volume={1} />
        </Track>
      ) : null}

      {/* Optional Music Bed */}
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
          const durationInFrames = Math.max(
            1,
            Math.min(rawDuration, nextFrom - from),
          );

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
