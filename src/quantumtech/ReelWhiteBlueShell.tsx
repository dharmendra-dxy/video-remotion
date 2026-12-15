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
import {
  EnquiryPageFlip2D,
  FollowupSourceChips2D,
  MoneyLoss2D,
} from "./scenes/EnquiryScenes2D";
import { FilmOverlay } from "./scenes/FilmOverlay";
import { LogoOutro } from "./scenes/LogoOutro";
import {
  ClockPunchline2D,
  ExamChipsOverlay2D,
  ManualMarksTear2D,
  ParentLine2D,
} from "./scenes/ResultsScenes2D";
import {
  AccountantWalkout2D,
  AllInOneOverlay2D,
  AlmirahTermites2D,
  AuditLogOverlay2D,
} from "./scenes/SevenRegistersScenes2D";
import { applyHookToBeats } from "./scripts/hooks";
import { QT_BLUE_COLORS } from "./theme";
import { Reel345_3DStage } from "./three/Reel345_3DStage";
import type { Beat, HookId, SfxCue } from "./types";

export type ReelWhiteBlueProps = {
  readonly title: string;
  readonly brandName: string;
  readonly platformTag: string;
  readonly durationSeconds: number;
  readonly voSrc: string;
  readonly musicSrc: string;
  readonly hookId?: HookId;
  readonly outroTagline: string;
  readonly showSchoolBadge?: boolean;
  readonly beats: readonly Beat[];
  readonly sfxCues: readonly SfxCue[];
};

export const ReelWhiteBlueShell: React.FC<ReelWhiteBlueProps> = ({
  brandName,
  platformTag,
  voSrc,
  musicSrc,
  hookId = "default",
  outroTagline,
  showSchoolBadge = false,
  beats: rawBeats,
  sfxCues,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stageScale = breathingScale(frame);
  const currentSec = frame / fps;

  const beats = applyHookToBeats(rawBeats, hookId);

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
      <AbsoluteFill style={{ scale: `${stageScale}` }}>
        <Reel345_3DStage beats={beats} />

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
                  {/* Reel 3 scenes */}
                  {beat.scene === "manualMarksTear" && <ManualMarksTear2D />}
                  {beat.scene === "parentLine" && <ParentLine2D />}
                  {beat.scene === "examSuitePhone" && beat.chips && (
                    <ExamChipsOverlay2D chips={beat.chips} />
                  )}
                  {beat.scene === "clockPunchline" && <ClockPunchline2D />}

                  {/* Reel 4 scenes */}
                  {beat.scene === "almirahTermites" && <AlmirahTermites2D />}
                  {beat.scene === "accountantWalkout" && <AccountantWalkout2D />}
                  {beat.scene === "allInOneDashboard" && beat.chips && (
                    <AllInOneOverlay2D chips={beat.chips} />
                  )}
                  {beat.scene === "shieldAudit" && <AuditLogOverlay2D />}

                  {/* Reel 5 scenes */}
                  {beat.scene === "enquiryPageFlip" && <EnquiryPageFlip2D />}
                  {beat.scene === "moneyLoss" && <MoneyLoss2D />}
                  {beat.scene === "followupPhone" && beat.chips && (
                    <FollowupSourceChips2D chips={beat.chips} />
                  )}

                  {/* Shared White & Blue Outro */}
                  {beat.scene === "logoOutro" && (
                    <LogoOutro
                      brandName={brandName}
                      platformTag={platformTag}
                      tagline={outroTagline}
                      variant="whiteBlue"
                      showSchoolBadge={showSchoolBadge}
                    />
                  )}
                </BeatTransitionWrapper>
              </Sequence>
            );
          })}
        </Track>
      </AbsoluteFill>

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

      <FilmOverlay variant="whiteBlue" />

      {voSrc ? (
        <Track name="Voiceover">
          <Audio src={staticFile(voSrc)} volume={1} />
        </Track>
      ) : null}

      {musicSrc ? (
        <Track name="Music">
          <Audio
            src={staticFile(musicSrc)}
            volume={isVoActive ? 0.12 : 0.35}
          />
        </Track>
      ) : null}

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
