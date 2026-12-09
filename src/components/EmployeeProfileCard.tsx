import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { TRUETYM_COLORS } from "../theme";
import { ArjunAvatar } from "./ArjunAvatar";

export type DocTileStatus = "hidden" | "pending" | "approved" | "rejected";

export type ProfileCardProps = {
  readonly progress: number; // 0..100
  readonly basicDone?: boolean;
  readonly employmentDone?: boolean;
  readonly govIdsDone?: boolean;
  readonly bankDone?: boolean;
  readonly documents?: readonly {
    label: string;
    status: DocTileStatus;
  }[];
  readonly shiftChip?: boolean;
  readonly leaveChip?: boolean;
  readonly flipProgress?: number; // 0 = front checklist, 1 = flipped Ready card
  readonly scale?: number;
  readonly style?: React.CSSProperties;
};

/**
 * Centerpiece Employee Profile Card shared across Scenes 2, 3, 4, 5, and 7.
 * Stays locked at center frame (540x730) so scenes transition cleanly without flicker.
 */
export const EmployeeProfileCard: React.FC<ProfileCardProps> = ({
  progress,
  basicDone = false,
  employmentDone = false,
  govIdsDone = false,
  bankDone = false,
  documents = [],
  shiftChip = false,
  leaveChip = false,
  flipProgress = 0,
  scale = 1,
  style,
}) => {
  const clampedPct = Math.max(0, Math.min(100, Math.round(progress)));
  const ringR = 40;
  const circumference = 2 * Math.PI * ringR;
  const strokeOffset = circumference * (1 - clampedPct / 100);

  const isFlipped = flipProgress >= 0.5;
  const rotateY =
    flipProgress > 0 && flipProgress < 1
      ? interpolate(flipProgress, [0, 0.5, 1], [0, 90, 0])
      : 0;

  return (
    <div
      style={{
        width: 540,
        height: 730,
        perspective: 1400,
        transform: scale !== 1 ? `scale(${scale})` : undefined,
        ...style,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 34,
          backgroundColor: isFlipped ? TRUETYM_COLORS.forest : "#FFFFFF",
          border: `4px solid ${
            isFlipped
              ? TRUETYM_COLORS.lime
              : clampedPct === 100
                ? TRUETYM_COLORS.emerald
                : TRUETYM_COLORS.mintBorder
          }`,
          boxShadow: isFlipped
            ? "0 30px 80px rgba(28, 78, 57, 0.34)"
            : "0 26px 72px rgba(28, 78, 57, 0.16)",
          padding: "26px 28px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transform: rotateY !== 0 ? `rotateY(${rotateY}deg)` : undefined,
        }}
      >
        {!isFlipped ? (
          <>
            {/* Top Header: Arjun Avatar + Title + Animated Completion Ring */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingBottom: 16,
                borderBottom: `2px solid ${TRUETYM_COLORS.mintSurface}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <ArjunAvatar
                  size={74}
                  status={clampedPct >= 45 ? "green" : "neutral"}
                  mood={clampedPct > 0 ? "happy" : "ready"}
                  badge={clampedPct === 100 ? "check" : "none"}
                />
                <div>
                  <div
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 25,
                      color: TRUETYM_COLORS.forest,
                    }}
                  >
                    Arjun Mehta
                  </div>
                  <div
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 700,
                      fontSize: 15,
                      color: TRUETYM_COLORS.emerald,
                    }}
                  >
                    Pre-Joining Profile · Oct 15
                  </div>
                </div>
              </div>

              {/* Progress Ring */}
              <div
                style={{
                  position: "relative",
                  width: 96,
                  height: 96,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="96" height="96" viewBox="0 0 96 96">
                  <circle
                    cx="48"
                    cy="48"
                    r={ringR}
                    fill="none"
                    stroke={TRUETYM_COLORS.mintSurface}
                    strokeWidth="9"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r={ringR}
                    fill="none"
                    stroke={
                      clampedPct === 100
                        ? TRUETYM_COLORS.lime
                        : TRUETYM_COLORS.emerald
                    }
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeOffset}
                    transform="rotate(-90 48 48)"
                  />
                </svg>
                <div
                  style={{
                    position: "absolute",
                    fontFamily: "Manrope",
                    fontWeight: 800,
                    fontSize: 21,
                    color: TRUETYM_COLORS.forest,
                  }}
                >
                  {clampedPct}%
                </div>
              </div>
            </div>

            {/* Section Checklist */}
            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {[
                {
                  title: "Basic Information",
                  sub: "Name · Email · Phone",
                  done: basicDone,
                },
                {
                  title: "Employment Information",
                  sub: "Product Ops · Joining 15 Oct",
                  done: employmentDone,
                },
                {
                  title: "Government IDs",
                  sub: "PAN · Aadhaar · UAN",
                  done: govIdsDone,
                },
                {
                  title: "Bank A/C Details",
                  sub: "A/C •••• 4829 · HDFC0001402",
                  done: bankDone,
                },
              ].map((sec) => (
                <div
                  key={sec.title}
                  style={{
                    borderRadius: 16,
                    padding: "11px 16px",
                    backgroundColor: sec.done
                      ? "#ECFDF5"
                      : TRUETYM_COLORS.mintBg,
                    border: `2px solid ${
                      sec.done
                        ? TRUETYM_COLORS.emerald
                        : TRUETYM_COLORS.mintBorder
                    }`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "Manrope",
                        fontWeight: 800,
                        fontSize: 18,
                        color: sec.done
                          ? TRUETYM_COLORS.forest
                          : TRUETYM_COLORS.mutedInk,
                      }}
                    >
                      {sec.title}
                    </div>
                    <div
                      style={{
                        fontFamily: "Manrope",
                        fontWeight: 600,
                        fontSize: 13.5,
                        color: sec.done
                          ? TRUETYM_COLORS.emerald
                          : "#94A3B8",
                      }}
                    >
                      {sec.done ? sec.sub : "Waiting for details..."}
                    </div>
                  </div>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 9999,
                      backgroundColor: sec.done
                        ? TRUETYM_COLORS.emerald
                        : "#E2E8F0",
                      color: sec.done ? "#FFFFFF" : "#94A3B8",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 16,
                    }}
                  >
                    {sec.done ? "✓" : "○"}
                  </div>
                </div>
              ))}

              {/* Employee Documents Section */}
              <div
                style={{
                  borderRadius: 18,
                  padding: "12px 16px",
                  backgroundColor: TRUETYM_COLORS.mintBg,
                  border: `2px solid ${
                    documents.some((d) => d.status !== "hidden")
                      ? TRUETYM_COLORS.emerald
                      : TRUETYM_COLORS.mintBorder
                  }`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 17,
                      color: TRUETYM_COLORS.forest,
                    }}
                  >
                    Employee Documents
                  </span>
                  <span
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 700,
                      fontSize: 13,
                      color: TRUETYM_COLORS.mutedInk,
                    }}
                  >
                    {documents.filter((d) => d.status !== "hidden").length} / 3
                  </span>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  {documents.length === 0 ||
                  documents.every((d) => d.status === "hidden") ? (
                    <div
                      style={{
                        fontFamily: "Manrope",
                        fontWeight: 600,
                        fontSize: 14,
                        color: "#94A3B8",
                        padding: "6px 0",
                      }}
                    >
                      Offer Letter · Confirmation · ID Proof
                    </div>
                  ) : (
                    documents.map((doc) => {
                      if (doc.status === "hidden") return null;
                      const badgeBg =
                        doc.status === "approved"
                          ? "#DCFCE7"
                          : doc.status === "rejected"
                            ? TRUETYM_COLORS.amberBg
                            : "#F1F5F9";
                      const badgeColor =
                        doc.status === "approved"
                          ? TRUETYM_COLORS.forest
                          : doc.status === "rejected"
                            ? "#B45309"
                            : "#475569";
                      const badgeLabel =
                        doc.status === "approved"
                          ? "Approved ✓"
                          : doc.status === "rejected"
                            ? "Sent back ↩"
                            : "Pending";
                      return (
                        <div
                          key={doc.label}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            backgroundColor: "#FFFFFF",
                            borderRadius: 10,
                            padding: "6px 12px",
                            border: `1.5px solid ${
                              doc.status === "approved"
                                ? TRUETYM_COLORS.emerald
                                : doc.status === "rejected"
                                  ? TRUETYM_COLORS.amberWarn
                                  : "#CBD5E1"
                            }`,
                          }}
                        >
                          <span
                            style={{
                              fontFamily: "Manrope",
                              fontWeight: 700,
                              fontSize: 14.5,
                              color: TRUETYM_COLORS.forest,
                            }}
                          >
                            {doc.label}
                          </span>
                          <span
                            style={{
                              backgroundColor: badgeBg,
                              color: badgeColor,
                              padding: "3px 10px",
                              borderRadius: 9999,
                              fontFamily: "Manrope",
                              fontWeight: 800,
                              fontSize: 12.5,
                            }}
                          >
                            {badgeLabel}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Policy Chips Slot */}
            <div
              style={{
                display: "flex",
                gap: 10,
                minHeight: 44,
                alignItems: "center",
              }}
            >
              <div
                style={{
                  flex: 1,
                  borderRadius: 12,
                  padding: "9px 12px",
                  backgroundColor: shiftChip
                    ? TRUETYM_COLORS.forest
                    : TRUETYM_COLORS.mintSurface,
                  color: shiftChip ? TRUETYM_COLORS.lime : "#94A3B8",
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 14,
                  textAlign: "center",
                  border: `2px solid ${
                    shiftChip
                      ? TRUETYM_COLORS.lime
                      : TRUETYM_COLORS.mintBorder
                  }`,
                }}
              >
                {shiftChip ? "Shift: 9:00–18:00 ✓" : "Shift: Unassigned"}
              </div>
              <div
                style={{
                  flex: 1,
                  borderRadius: 12,
                  padding: "9px 12px",
                  backgroundColor: leaveChip
                    ? TRUETYM_COLORS.forest
                    : TRUETYM_COLORS.mintSurface,
                  color: leaveChip ? TRUETYM_COLORS.lime : "#94A3B8",
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 14,
                  textAlign: "center",
                  border: `2px solid ${
                    leaveChip
                      ? TRUETYM_COLORS.lime
                      : TRUETYM_COLORS.mintBorder
                  }`,
                }}
              >
                {leaveChip ? "Leave policy: Standard ✓" : "Leave: Unassigned"}
              </div>
            </div>
          </>
        ) : (
          /* Flipped READY State (Scene 5 finale & Scene 7 wall) */
          <div
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 6px",
            }}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Img
                src={staticFile("truetym-logo.png")}
                style={{ width: 165, height: 34, objectFit: "contain" }}
              />
              <span
                style={{
                  backgroundColor: TRUETYM_COLORS.lime,
                  color: TRUETYM_COLORS.forestDeep,
                  padding: "7px 16px",
                  borderRadius: 9999,
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 16,
                }}
              >
                100% COMPLETE
              </span>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
              }}
            >
              <ArjunAvatar
                size={132}
                status="green"
                mood="happy"
                badge="check"
              />
              <div
                style={{
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 34,
                  color: "#FFFFFF",
                }}
              >
                Arjun Mehta
              </div>
              <div
                style={{
                  backgroundColor: TRUETYM_COLORS.lime,
                  color: TRUETYM_COLORS.forestDeep,
                  padding: "12px 38px",
                  borderRadius: 9999,
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 30,
                  boxShadow: "0 14px 36px rgba(141, 227, 43, 0.35)",
                }}
              >
                READY ✓
              </div>
            </div>

            <div
              style={{
                width: "100%",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              {[
                "Profile & IDs ✓",
                "Bank → Payroll ✓",
                "Salary: ₹ 74,600 ✓",
                "Shift · 9:00–18:00 ✓",
              ].map((item) => (
                <div
                  key={item}
                  style={{
                    backgroundColor: "rgba(255,255,255,0.1)",
                    border: "1.5px solid rgba(141,227,43,0.45)",
                    borderRadius: 12,
                    padding: "10px 12px",
                    fontFamily: "Manrope",
                    fontWeight: 700,
                    fontSize: 14.5,
                    color: "#FFFFFF",
                    textAlign: "center",
                  }}
                >
                  {item}
                </div>
              ))}
            </div>

            <div
              style={{
                width: "100%",
                backgroundColor: "rgba(141,227,43,0.16)",
                border: `2px solid ${TRUETYM_COLORS.lime}`,
                borderRadius: 16,
                padding: "12px 18px",
                textAlign: "center",
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 17,
                color: TRUETYM_COLORS.lime,
              }}
            >
              Verified Oct 14 · 1 Day Before Joining (Oct 15)
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
