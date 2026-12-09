import React from "react";
import {
  Easing,
  Interactive,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../../font";
import { ArjunAvatar } from "../../components/ArjunAvatar";
import { ArjunWalker } from "../../components/ArjunWalker";
import { FlatAvatar } from "../../components/FlatAvatar";
import { PriyaCharacter } from "../../components/PriyaAvatar";
import { SceneCaptionPill } from "../../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../../theme";

/**
 * Scene 6 — Day One (1:04 - 1:20 = 492 frames incl. 12f fade transitions)
 * Beat 6A (0..172f): EXACT MATCH-CUT to Scene 1! Same entrance, same bag, same camera framing.
 *   No clipboard — Arjun pulls out phone & taps Punch In -> green ripple.
 * Beat 6B (172..324f): Top-down geofence map centered cleanly (9:16 friendly), Arjun's pin inside turns green.
 * Beat 6C (324..492f): Live team board where Arjun's tile is already there, flipping to Present · 9:04 AM.
 *   Final beat: Day 1 stamp lands in corner (answering Scene 1's Day 7).
 */
const OB06DayOneInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 6A: Exact match-cut walk-in (0..54f -> left: 250, top: 245)
  const walkProg = interpolate(frame, [0, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const arjunX = interpolate(walkProg, [0, 1], [-220, 250]);
  const stridePhase = frame < 54 ? frame * 0.34 : 0;

  const hasPhone = frame >= 60;
  const phonePop = spring({
    frame: frame - 68,
    fps,
    config: { damping: 15, stiffness: 150 },
  });
  const tapScale = interpolate(frame, [104, 110, 118], [1, 0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const punchedIn = frame >= 110;
  const rippleProg = interpolate(frame, [110, 152], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  // Beat 6B (172..324f): Top-down geofence map
  const mapPop = spring({
    frame: frame - 172,
    fps,
    config: { damping: 16, stiffness: 140 },
  });
  const pinDrop = spring({
    frame: frame - 208,
    fps,
    config: { damping: 12, stiffness: 175 },
  });
  const geoVerified = frame >= 232;
  const geoPulse = interpolate(frame, [232, 290], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Beat 6C (324..492f): Team Attendance Board + Day 1 Stamp
  const boardPop = spring({
    frame: frame - 324,
    fps,
    config: { damping: 16, stiffness: 135 },
  });
  const arjunPresent = frame >= 366;
  const flipScale = spring({
    frame: frame - 366,
    fps,
    config: { damping: 12, stiffness: 180 },
  });
  const day1Stamp = spring({
    frame: frame - 410,
    fps,
    config: { damping: 11, stiffness: 200 },
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: TRUETYM_COLORS.mintBg,
        overflow: "hidden",
      }}
    >
      {/* BEAT 6A: Match-Cut Entrance + Phone Punch In (0..172f) */}
      {frame < 172 && (
        <>
          {/* Bright daylight TrueTym office background matching Scene 1 architecture */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, #FFFFFF 0%, #F3FBF7 72%, #D1FAE5 72%, #A7F3D0 100%)",
            }}
          />

          {/* Same entrance door frame on left (exact match to Scene 1) */}
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 140,
              width: 240,
              height: 640,
              borderRadius: "18px 18px 0 0",
              backgroundColor: "#E7F7EE",
              border: `6px solid ${TRUETYM_COLORS.emerald}`,
            }}
          >
            <div
              style={{
                position: "absolute",
                right: 22,
                top: 300,
                width: 14,
                height: 54,
                borderRadius: 7,
                backgroundColor: TRUETYM_COLORS.forest,
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              left: 68,
              top: 52,
              backgroundColor: TRUETYM_COLORS.forest,
              color: TRUETYM_COLORS.lime,
              padding: "10px 24px",
              borderRadius: 9999,
              fontFamily: "Manrope",
              fontWeight: 800,
              fontSize: 22,
              boxShadow: "0 10px 24px rgba(28, 78, 57, 0.18)",
            }}
          >
            DAY 1 · 09:04 AM · ONBOARDED ✓
          </div>

          {/* ARJUN — EXACT MATCH-CUT POSITION (left: 250, top: 245, scale: 1.06) */}
          <div
            style={{
              position: "absolute",
              left: arjunX,
              top: 245,
              zIndex: 14,
            }}
          >
            <ArjunWalker
              scale={1.06}
              desaturated={false}
              stridePhase={stridePhase}
              propType={hasPhone ? "phone" : "none"}
              mood="happy"
            />
          </div>

          {/* Arjun's Phone Punch-In Card (right of Arjun) */}
          {frame >= 66 && (
            <div
              style={{
                position: "absolute",
                left: 840,
                top: 130,
                width: 400,
                height: 680,
                borderRadius: 50,
                backgroundColor: "#FFFFFF",
                border: `10px solid ${TRUETYM_COLORS.forest}`,
                boxShadow: "0 28px 74px rgba(28, 78, 57, 0.22)",
                padding: "30px 26px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `scale(${phonePop})`,
                zIndex: 16,
              }}
            >
              <div style={{ width: 110, height: 14, borderRadius: 9999, backgroundColor: TRUETYM_COLORS.forest }} />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 20, color: TRUETYM_COLORS.mutedInk }}>
                  Day 1 · 09:04 AM
                </div>
                <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 30, color: TRUETYM_COLORS.forest, marginTop: 6 }}>
                  {punchedIn ? "Punched In ✓" : "Ready to Start"}
                </div>
              </div>

              <div
                style={{
                  position: "relative",
                  width: 220,
                  height: 220,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {punchedIn && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 9999,
                      border: `6px solid ${TRUETYM_COLORS.emerald}`,
                      transform: `scale(${interpolate(rippleProg, [0, 1], [1, 1.85])})`,
                      opacity: interpolate(rippleProg, [0, 1], [0.9, 0]),
                    }}
                  />
                )}
                <div
                  style={{
                    width: 204,
                    height: 204,
                    borderRadius: 9999,
                    backgroundColor: punchedIn ? TRUETYM_COLORS.forest : TRUETYM_COLORS.emerald,
                    border: `8px solid ${punchedIn ? TRUETYM_COLORS.lime : "#A7F3D0"}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: `scale(${tapScale})`,
                  }}
                >
                  {punchedIn ? (
                    <svg width="86" height="86" viewBox="0 0 64 64">
                      <path
                        d="M 14 33 L 27 46 L 51 19"
                        fill="none"
                        stroke={TRUETYM_COLORS.lime}
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 28, color: "#FFFFFF" }}>
                      PUNCH IN
                    </span>
                  )}
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <ArjunAvatar
                  size={56}
                  status={punchedIn ? "green" : "neutral"}
                  badge={punchedIn ? "check" : "none"}
                />
                <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 18, color: TRUETYM_COLORS.forest }}>
                  {punchedIn ? "✓ Inside Geofence" : "Site A · HQ"}
                </span>
              </div>
            </div>
          )}
        </>
      )}

      {/* BEAT 6B: Top-Down Geofence Map (172..324f, centered for 9:16 crop!) */}
      {frame >= 172 && frame < 324 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F3FBF7 70%)",
          }}
        >
          <div
            style={{
              position: "relative",
              width: 960,
              height: 690,
              borderRadius: 36,
              backgroundColor: "#ECFDF5",
              border: `4px solid ${TRUETYM_COLORS.emerald}`,
              boxShadow: "0 28px 74px rgba(28, 78, 57, 0.18)",
              marginBottom: 50,
              overflow: "hidden",
              transform: `scale(${mapPop})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Subtle top-down street grid lines */}
            <svg width="960" height="690" viewBox="0 0 960 690" style={{ position: "absolute", inset: 0 }}>
              <path d="M 0 180 L 960 180 M 0 510 L 960 510 M 240 0 L 240 690 M 720 0 L 720 690" stroke="#D1FAE5" strokeWidth="18" />
              <rect x="380" y="255" width="200" height="180" rx="22" fill="#FFFFFF" stroke={TRUETYM_COLORS.mintBorder} strokeWidth="4" />
              <text x="480" y="592" textAnchor="middle" fill={TRUETYM_COLORS.forest} fontFamily="Manrope" fontWeight="800" fontSize="22">
                SITE A · HQ GEOFENCE
              </text>
            </svg>

            {/* Top header bar */}
            <div
              style={{
                position: "absolute",
                top: 24,
                left: 30,
                right: 30,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 26, color: TRUETYM_COLORS.forest }}>
                Geofence Verification
              </span>
              <span
                style={{
                  backgroundColor: geoVerified ? TRUETYM_COLORS.forest : TRUETYM_COLORS.mintSurface,
                  color: geoVerified ? TRUETYM_COLORS.lime : TRUETYM_COLORS.forest,
                  padding: "8px 20px",
                  borderRadius: 9999,
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 18,
                }}
              >
                {geoVerified ? "Inside Zone · Verified ✓" : "Locating..."}
              </span>
            </div>

            {/* Dashed Geofence Circle */}
            <div
              style={{
                position: "relative",
                width: 420,
                height: 420,
                borderRadius: 9999,
                backgroundColor: "rgba(25, 161, 111, 0.12)",
                border: `5px dashed ${TRUETYM_COLORS.emerald}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {geoVerified && (
                <div
                  style={{
                    position: "absolute",
                    width: 190,
                    height: 190,
                    borderRadius: 9999,
                    border: `5px solid ${TRUETYM_COLORS.lime}`,
                    transform: `scale(${interpolate(geoPulse, [0, 1], [0.8, 1.9])})`,
                    opacity: interpolate(geoPulse, [0, 1], [0.9, 0]),
                  }}
                />
              )}
              <div
                style={{
                  transform: `translateY(${interpolate(pinDrop, [0, 1], [-80, 0])}px) scale(${pinDrop})`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <ArjunAvatar
                  size={112}
                  status={geoVerified ? "green" : "neutral"}
                  mood="happy"
                  badge={geoVerified ? "check" : "none"}
                  showNameTag
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BEAT 6C: Live Team Attendance Board + Day 1 Stamp (324..492f) */}
      {frame >= 324 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #F3FBF7 70%)",
          }}
        >
          <div
            style={{
              position: "relative",
              width: 1280,
              backgroundColor: "#FFFFFF",
              borderRadius: 36,
              border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
              boxShadow: "0 26px 72px rgba(28, 78, 57, 0.14)",
              padding: "34px 40px",
              marginBottom: 64,
              transform: `scale(${interpolate(boardPop, [0, 1], [0.88, 1])})`,
              opacity: interpolate(boardPop, [0, 0.25], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }}>
              <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 32, color: TRUETYM_COLORS.forest }}>
                Live Team Attendance Board
              </span>
              <span style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 22, color: TRUETYM_COLORS.emerald }}>
                ● Day 1 Roster Synced
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 22 }}>
              {/* Arjun's Tile — Already on the roster, flipping to Present · 9:04 AM */}
              <div
                style={{
                  borderRadius: 24,
                  padding: "24px 26px",
                  backgroundColor: arjunPresent ? "#DCFCE7" : "#F1F5F9",
                  border: `4px solid ${arjunPresent ? TRUETYM_COLORS.emerald : "#CBD5E1"}`,
                  boxShadow: arjunPresent ? "0 16px 36px rgba(25, 161, 111, 0.24)" : "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  transform: arjunPresent
                    ? `scale(${interpolate(flipScale, [0, 0.5, 1], [1.08, 0.97, 1])})`
                    : undefined,
                }}
              >
                <ArjunAvatar
                  size={84}
                  status={arjunPresent ? "green" : "neutral"}
                  mood="happy"
                  badge={arjunPresent ? "check" : "none"}
                />
                <div>
                  <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 25, color: TRUETYM_COLORS.forest }}>
                    Arjun (New Hire)
                  </div>
                  <div
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 19,
                      color: arjunPresent ? TRUETYM_COLORS.emerald : "#64748B",
                      marginTop: 4,
                    }}
                  >
                    {arjunPresent ? "Present · 9:04 AM ✓" : "Scheduled · 9:00 AM"}
                  </div>
                </div>
              </div>

              {/* Priya tile (HR Manager continuity!) */}
              <div
                style={{
                  borderRadius: 24,
                  padding: "24px 26px",
                  backgroundColor: TRUETYM_COLORS.mintBg,
                  border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 9999,
                    backgroundColor: "#DCFCE7",
                    border: `4px solid ${TRUETYM_COLORS.emerald}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  <PriyaCharacter act={2} mood="happy" scale={0.23} />
                </div>
                <div>
                  <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 24, color: TRUETYM_COLORS.forest }}>
                    Priya (HR)
                  </div>
                  <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 18, color: TRUETYM_COLORS.mutedInk, marginTop: 4 }}>
                    Present · 8:55 AM
                  </div>
                </div>
              </div>

              {/* Teammates */}
              {[
                { name: "Maya", time: "Present · 8:58 AM", shirt: "#19A16F" },
                { name: "Aarav", time: "Present · 9:00 AM", shirt: "#1C4E39" },
                { name: "Neha", time: "Present · 9:01 AM", shirt: "#22C58B" },
                { name: "Kabir", time: "Present · 8:59 AM", shirt: "#19A16F" },
              ].map((tm) => (
                <div
                  key={tm.name}
                  style={{
                    borderRadius: 24,
                    padding: "24px 26px",
                    backgroundColor: TRUETYM_COLORS.mintBg,
                    border: `2px solid ${TRUETYM_COLORS.mintBorder}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                  }}
                >
                  <FlatAvatar size={80} shirtColor={tm.shirt} status="green" badge="check" />
                  <div>
                    <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 24, color: TRUETYM_COLORS.forest }}>
                      {tm.name}
                    </div>
                    <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 18, color: TRUETYM_COLORS.mutedInk, marginTop: 4 }}>
                      {tm.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Last beat: DAY 1 stamp lands in corner (answering Scene 1's Day 7!) */}
          {frame >= 410 && (
            <div
              style={{
                position: "absolute",
                right: 92,
                top: 66,
                backgroundColor: TRUETYM_COLORS.forest,
                border: `5px solid ${TRUETYM_COLORS.lime}`,
                borderRadius: 26,
                padding: "16px 32px",
                boxShadow: "0 20px 50px rgba(28, 78, 57, 0.34)",
                transform: `rotate(-4deg) scale(${interpolate(day1Stamp, [0, 1], [1.9, 1])})`,
                opacity: interpolate(day1Stamp, [0, 0.25], [0, 1], { extrapolateRight: "clamp" }),
                zIndex: 30,
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 38, color: TRUETYM_COLORS.lime, lineHeight: 1 }}>
                DAY 1 ✓
              </div>
              <div style={{ fontFamily: "Manrope", fontWeight: 700, fontSize: 15, color: "#FFFFFF", marginTop: 4 }}>
                Minute one, not Week two
              </div>
            </div>
          )}
        </div>
      )}

      <SceneCaptionPill name="OB Scene 6 caption">
        Geofenced punch-in · On the roster from minute one
      </SceneCaptionPill>
    </div>
  );
};

export const OB06DayOne = Interactive.create({
  Component: OB06DayOneInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
