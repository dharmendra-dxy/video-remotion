import React from "react";
import {
  Easing,
  Img,
  Interactive,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../font";
import { FlatAvatar } from "../components/FlatAvatar";
import { SceneCaptionPill } from "../components/SceneCaptionPill";
import { TRUETYM_COLORS } from "../theme";

const Scene6PayrollInner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..82): Green checkmarks flow along conveyor -> stack into Timesheet
  // Badges pop along conveyor: Overtime (20f), Deductions (40f), Tax (60f)
  const badges = [
    { label: "+ Overtime", x: 36, frame: 20 },
    { label: "− Deductions", x: 215, frame: 40 },
    { label: "✓ Tax", x: 422, frame: 60 },
  ];

  // Timesheet stack builds (28..82)
  const timesheetStack = spring({
    frame: frame - 28,
    fps,
    config: { damping: 16, stiffness: 135 },
  });

  // Phase 2 (84..140): Origami-style fold from Timesheet -> Payslip
  const foldProgress = interpolate(frame, [84, 138], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const isPayslipRevealed = foldProgress >= 0.5;

  // Phase 3 (140..214): Payslips fan out to 4 avatars & single ₹ total locks in
  const totalLockSpring = spring({
    frame: frame - 166,
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  const countValue = Math.round(
    interpolate(frame, [144, 192], [0, 1482500], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    }),
  );

  const formattedRupees = countValue.toLocaleString("en-IN");

  const fanTargets = [
    { x: 430, y: -190, rot: -8, name: "Aarav", shirt: "#19A16F" },
    { x: 470, y: -62, rot: -2, name: "Maya", shirt: "#1C4E39" },
    { x: 470, y: 68, rot: 4, name: "Rohan", shirt: "#22C58B" },
    { x: 430, y: 196, rot: 9, name: "Priya", shirt: "#19A16F" },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#FFFFFF",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Clean soft green gradient glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 52% 46%, #EDFBF3 0%, #FFFFFF 70%)",
        }}
      />

      {/* Stage Container */}
      <div
        style={{
          position: "relative",
          width: 1620,
          height: 680,
          marginBottom: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* LEFT: Conveyor track carrying green checkmarks from Scene 3 */}
        <div
          style={{
            position: "absolute",
            left: 10,
            top: 295,
            width: 550,
            height: 90,
            borderRadius: 45,
            backgroundColor: TRUETYM_COLORS.mintSurface,
            border: `3px solid ${TRUETYM_COLORS.mintBorder}`,
            boxShadow: "inset 0 4px 12px rgba(28,78,57,0.06)",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
          }}
        >
          {/* Conveyor rollers */}
          {Array.from({ length: 10 }, (_, r) => (
            <div
              key={r}
              style={{
                position: "absolute",
                left: 24 + r * 58,
                width: 14,
                height: 14,
                borderRadius: 9999,
                backgroundColor: TRUETYM_COLORS.mintBorder,
              }}
            />
          ))}

          {/* Moving Green Checkmarks */}
          {[0, 1, 2, 3, 4].map((c) => {
            const checkProg = interpolate(
              frame,
              [c * 14, c * 14 + 62],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            );
            const cx = interpolate(checkProg, [0, 1], [-60, 560]);
            const op = interpolate(checkProg, [0, 0.1, 0.85, 1], [0, 1, 1, 0]);
            return (
              <div
                key={c}
                style={{
                  position: "absolute",
                  left: cx,
                  width: 58,
                  height: 58,
                  borderRadius: 9999,
                  backgroundColor: TRUETYM_COLORS.emerald,
                  border: "3px solid #FFFFFF",
                  boxShadow: "0 8px 18px rgba(25, 161, 111, 0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: op,
                }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24">
                  <path
                    d="M 5 12.5 L 10 17.5 L 19 7"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            );
          })}
        </div>

        {/* Floating Conveyor Badges: Overtime, Deductions, Tax */}
        {badges.map((b) => {
          const bPop = spring({
            frame: frame - b.frame,
            fps,
            config: { damping: 13, stiffness: 170 },
          });
          return (
            <div
              key={b.label}
              style={{
                position: "absolute",
                left: b.x,
                top: 205,
                padding: "11px 20px",
                borderRadius: 9999,
                backgroundColor: TRUETYM_COLORS.forest,
                color: TRUETYM_COLORS.lime,
                border: `2.5px solid ${TRUETYM_COLORS.lime}`,
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 20,
                boxShadow: "0 14px 28px rgba(28, 78, 57, 0.22)",
                transform: `translateY(${interpolate(bPop, [0, 1], [50, 0])}px) scale(${bPop})`,
                opacity: interpolate(bPop, [0, 0.25], [0, 1], {
                  extrapolateRight: "clamp",
                }),
              }}
            >
              {b.label}
            </div>
          );
        })}

        {/* CENTER: Timesheet -> Origami Fold -> Payslip */}
        <div
          style={{
            position: "absolute",
            left: 590,
            top: 110,
            width: 380,
            height: 450,
            perspective: foldProgress < 0.99 ? 1200 : undefined,
            zIndex: 12,
            transform: `scale(${interpolate(timesheetStack, [0, 1], [0.7, 1])})`,
            opacity: interpolate(timesheetStack, [0, 0.2], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          {/* Origami folding container */}
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 28,
              backgroundColor: isPayslipRevealed
                ? TRUETYM_COLORS.forest
                : "#FFFFFF",
              border: `4px solid ${
                isPayslipRevealed
                  ? TRUETYM_COLORS.lime
                  : TRUETYM_COLORS.emerald
              }`,
              boxShadow: "0 28px 70px rgba(28, 78, 57, 0.22)",
              padding: 30,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transform:
                foldProgress < 0.99
                  ? `rotateY(${interpolate(
                      foldProgress,
                      [0, 0.5, 1],
                      [0, 90, 0],
                    )}deg) rotateX(${interpolate(
                      foldProgress,
                      [0, 0.5, 1],
                      [0, 18, 0],
                    )}deg) scale(${interpolate(
                      foldProgress,
                      [0, 0.5, 1],
                      [1, 0.84, 1.04],
                    )})`
                  : "scale(1.04)",
            }}
          >
            {!isPayslipRevealed ? (
              /* TIMESHEET VIEW (Before fold midpoint) */
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 28,
                      color: TRUETYM_COLORS.forest,
                    }}
                  >
                    TIMESHEET
                  </span>
                  <span
                    style={{
                      backgroundColor: TRUETYM_COLORS.mintSurface,
                      color: TRUETYM_COLORS.emerald,
                      padding: "6px 14px",
                      borderRadius: 9999,
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 18,
                    }}
                  >
                    168 hrs ✓
                  </span>
                </div>

                {[
                  { label: "Regular Hours", val: "160.0 h" },
                  { label: "Overtime (1.5x)", val: "8.0 h" },
                  { label: "Leave Paid", val: "8.0 h" },
                  { label: "Attendance Sync", val: "100%" },
                ].map((line, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "14px 16px",
                      borderRadius: 14,
                      backgroundColor: TRUETYM_COLORS.mintBg,
                      fontFamily: "Manrope",
                      fontSize: 20,
                      fontWeight: 700,
                      color: TRUETYM_COLORS.ink,
                    }}
                  >
                    <span>{line.label}</span>
                    <span style={{ color: TRUETYM_COLORS.emerald }}>
                      {line.val}
                    </span>
                  </div>
                ))}

                <div
                  style={{
                    textAlign: "center",
                    fontFamily: "Manrope",
                    fontWeight: 800,
                    fontSize: 18,
                    color: TRUETYM_COLORS.mutedInk,
                  }}
                >
                  Folding into Payroll...
                </div>
              </>
            ) : (
              /* PAYSLIP VIEW (After origami fold) */
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Img
                    src={staticFile("truetym-logo.png")}
                    style={{ width: 165, height: 35, objectFit: "contain" }}
                  />
                  <span
                    style={{
                      backgroundColor: TRUETYM_COLORS.lime,
                      color: TRUETYM_COLORS.forestDeep,
                      padding: "6px 14px",
                      borderRadius: 9999,
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 17,
                    }}
                  >
                    PAYSLIP · PAID
                  </span>
                </div>

                {[
                  { label: "Gross Earnings", val: "₹ 84,500", color: "#FFFFFF" },
                  { label: "Overtime Bonus", val: "+ ₹ 6,200", color: TRUETYM_COLORS.lime },
                  { label: "PF & Tax (TDS)", val: "− ₹ 8,450", color: "#A7F3D0" },
                ].map((row, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "13px 16px",
                      borderRadius: 14,
                      backgroundColor: "rgba(255,255,255,0.09)",
                      fontFamily: "Manrope",
                      fontSize: 20,
                      fontWeight: 700,
                      color: row.color,
                    }}
                  >
                    <span>{row.label}</span>
                    <span>{row.val}</span>
                  </div>
                ))}

                <div
                  style={{
                    borderTop: "2px solid rgba(255,255,255,0.2)",
                    paddingTop: 14,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 700,
                      fontSize: 20,
                      color: "rgba(255,255,255,0.8)",
                    }}
                  >
                    Net Credit
                  </span>
                  <span
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 30,
                      color: TRUETYM_COLORS.lime,
                    }}
                  >
                    ₹ 82,250 ✓
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* RIGHT: Payslips fanning out to Avatars */}
        {fanTargets.map((ft, idx) => {
          const itemSpring = spring({
            frame: frame - (140 + idx * 7),
            fps,
            config: { damping: 14, stiffness: 145 },
          });
          const x = interpolate(itemSpring, [0, 1], [680, 680 + ft.x]);
          const y = interpolate(itemSpring, [0, 1], [290, 290 + ft.y]);
          return (
            <div
              key={ft.name}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: 400,
                height: 94,
                borderRadius: 22,
                backgroundColor: "#FFFFFF",
                border: `2.5px solid ${TRUETYM_COLORS.emerald}`,
                boxShadow: "0 16px 36px rgba(28, 78, 57, 0.14)",
                padding: "10px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                transform: `rotate(${ft.rot * itemSpring}deg) scale(${interpolate(itemSpring, [0, 1], [0.4, 1])})`,
                opacity: interpolate(itemSpring, [0, 0.25], [0, 1], {
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <FlatAvatar
                  size={64}
                  shirtColor={ft.shirt}
                  status="green"
                  badge="check"
                />
                <div>
                  <div
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 800,
                      fontSize: 21,
                      color: TRUETYM_COLORS.forest,
                    }}
                  >
                    {ft.name}
                  </div>
                  <div
                    style={{
                      fontFamily: "Manrope",
                      fontWeight: 600,
                      fontSize: 16,
                      color: TRUETYM_COLORS.mutedInk,
                    }}
                  >
                    Payslip sent ✓
                  </div>
                </div>
              </div>
              <div
                style={{
                  backgroundColor: TRUETYM_COLORS.mintSurface,
                  color: TRUETYM_COLORS.forest,
                  padding: "8px 16px",
                  borderRadius: 12,
                  fontFamily: "Manrope",
                  fontWeight: 800,
                  fontSize: 20,
                }}
              >
                PDF
              </div>
            </div>
          );
        })}

        {/* Single ₹ Total locking in */}
        {frame >= 144 && (
          <div
            style={{
              position: "absolute",
              left: 48,
              top: 445,
              zIndex: 15,
              padding: "22px 36px",
              borderRadius: 26,
              backgroundColor: TRUETYM_COLORS.forest,
              border: `4px solid ${TRUETYM_COLORS.lime}`,
              boxShadow: "0 24px 60px rgba(28, 78, 57, 0.30)",
              display: "flex",
              flexDirection: "column",
              gap: 4,
              transform: `scale(${interpolate(totalLockSpring, [0, 1], [0.88, 1])})`,
              opacity: interpolate(frame, [144, 158], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span
              style={{
                fontFamily: "Manrope",
                fontWeight: 700,
                fontSize: 18,
                color: "rgba(255,255,255,0.78)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
              }}
            >
              Monthly Payroll Run · Locked
            </span>
            <span
              style={{
                fontFamily: "Manrope",
                fontWeight: 800,
                fontSize: 54,
                color: TRUETYM_COLORS.lime,
                letterSpacing: "-0.03em",
              }}
            >
              ₹ {formattedRupees}
            </span>
          </div>
        )}
      </div>

      {/* On-screen text */}
      <SceneCaptionPill name="Scene 6 caption">
        Timesheets → Payroll, automatically
      </SceneCaptionPill>
    </div>
  );
};

export const Scene6Payroll = Interactive.create({
  Component: Scene6PayrollInner,
  layout: "absolute-fill",
  schema: {
    ...Interactive.backgroundSchema,
  },
});
