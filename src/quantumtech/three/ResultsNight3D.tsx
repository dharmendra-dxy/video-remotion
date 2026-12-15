import { useThree } from "@react-three/fiber";
import React, { useLayoutEffect } from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import {
  RoundedBox3D,
  drawRoundedRect,
  useCanvasTexture,
} from "../../components3d/TrueTym3DPrimitives";
import { FONT_DEVANAGARI, FONT_LATIN } from "../fonts";
import { QT_BLUE_COLORS } from "../theme";
import { useStaticHtmlImage } from "./useLogoImage";

/**
 * Reel 3 Beat 1: Late-night desk lamp, marks register, calculator & 400 report cards stack.
 */
export const NightLampDesk3D: React.FC<{
  readonly localFrame: number;
}> = ({ localFrame }) => {
  const { fps } = useVideoConfig();
  const enter = spring({ frame: localFrame, fps, config: { damping: 16, mass: 0.6, stiffness: 130 } });

  const clockTex = useCanvasTexture(
    360,
    180,
    (ctx, w, h) => {
      ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#FCA5A5";
      ctx.font = `800 58px "${FONT_LATIN}", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("11:00 PM", w / 2, h / 2);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
    },
    [],
  );

  const registerTex = useCanvasTexture(
    520,
    660,
    (ctx, w, h) => {
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
      ctx.fillRect(0, 0, w, 110);
      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 38px "${FONT_LATIN}", sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("MARKS REGISTER", w / 2, 68);
      ctx.fillStyle = QT_BLUE_COLORS.danger;
      ctx.font = `800 44px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("400 CARDS LEFT", w / 2, 195);
      ctx.textAlign = "left";
      for (let i = 0; i < 7; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#CBD5E1" : "#E2E8F0";
        drawRoundedRect(ctx, 46, 250 + i * 52, w - 92, 22, 8);
        ctx.fill();
      }
    },
    [],
  );

  const sway = Math.sin(localFrame * 0.03) * 0.03;

  return (
    <group position={[0, -0.15, 0]} rotation={[0.08, -0.16 + sway, 0]}>
      {/* Desk */}
      <RoundedBox3D
        width={6.8}
        height={0.22}
        depth={5.4}
        radius={0.1}
        color="#DCE7F7"
        position={[0, -1.05, 0]}
      />

      {/* 3D Desk Lamp (left) */}
      <group position={[-1.65, -0.92, -0.4]}>
        {/* Base */}
        <RoundedBox3D width={0.85} height={0.12} depth={0.85} radius={0.2} color={QT_BLUE_COLORS.brandDeep} />
        {/* Stem */}
        <RoundedBox3D width={0.1} height={1.45} depth={0.1} radius={0.04} color="#475569" position={[-0.1, 0.72, 0]} rotation={[0, 0, -0.18]} />
        <RoundedBox3D width={0.1} height={1.0} depth={0.1} radius={0.04} color="#475569" position={[0.25, 1.65, 0]} rotation={[0, 0, -0.82]} />
        {/* Lamp Shade */}
        <group position={[0.68, 1.85, 0]} rotation={[0, 0, -0.55]}>
          <RoundedBox3D width={0.68} height={0.44} depth={0.68} radius={0.18} color={QT_BLUE_COLORS.brand} />
          {/* Warm glowing bulb cone */}
          <mesh position={[0, -0.26, 0]}>
            <sphereGeometry args={[0.16, 16, 16]} />
            <meshBasicMaterial color="#FEF08A" />
          </mesh>
        </group>
        {/* Warm light pool on desk */}
        <pointLight position={[0.75, 1.4, 0.2]} intensity={2.2} distance={5} color="#FDE047" />
      </group>

      {/* Marks Register in center-right */}
      <group position={[0.25, -0.78, 0.15]} rotation={[0, 0.14, 0]}>
        <RoundedBox3D width={2.35} height={0.32} depth={2.95} radius={0.05} color={QT_BLUE_COLORS.paperBeige} />
        <RoundedBox3D width={2.42} height={0.05} depth={3.02} radius={0.05} bevelSize={0.01} color="#334155" position={[0, 0.17, 0]}>
          <mesh position={[0, 0.042, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.24, 2.84]} />
            <meshBasicMaterial map={registerTex} />
          </mesh>
        </RoundedBox3D>
      </group>

      {/* Stack of 400 blank report cards */}
      <RoundedBox3D
        width={1.35}
        height={0.55}
        depth={1.8}
        radius={0.05}
        color="#FFFFFF"
        position={[1.72, -0.66, -0.35]}
        rotation={[0, -0.22, 0]}
      />

      {/* Floating 11:00 PM Clock Pill */}
      <group position={[1.15, 1.1, 0.3]} scale={interpolate(enter, [0, 1], [0.5, 1])}>
        <RoundedBox3D width={1.55} height={0.76} depth={0.14} radius={0.16} color={QT_BLUE_COLORS.brandDeep}>
          <mesh position={[0, 0, 0.075]}>
            <planeGeometry args={[1.44, 0.68]} />
            <meshBasicMaterial map={clockTex} />
          </mesh>
        </RoundedBox3D>
      </group>
    </group>
  );
};

/**
 * Reel 3 Beat 4 (second half): 3D Printer ejecting fanning Report Cards one by one.
 */
export const ReportCardPrinter3D: React.FC<{
  readonly localFrame: number; // 0..160
}> = ({ localFrame }) => {
  const { fps } = useVideoConfig();
  const CARD_COUNT = 6;

  const cardTex = useCanvasTexture(
    440,
    560,
    (ctx, w, h) => {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = QT_BLUE_COLORS.brand;
      ctx.fillRect(0, 0, w, 92);
      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 28px "${FONT_LATIN}", sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("REPORT CARD", w / 2, 58);

      ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
      ctx.font = `800 54px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("91.3%", w / 2, 230);

      ctx.fillStyle = "#DCFCE7";
      drawRoundedRect(ctx, 70, 290, w - 140, 68, 18);
      ctx.fill();
      ctx.fillStyle = QT_BLUE_COLORS.ok;
      ctx.font = `800 28px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("GRADE A+ ✓", w / 2, 334);

      ctx.fillStyle = QT_BLUE_COLORS.muted;
      ctx.font = `600 20px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("Quantum Tech Digital", w / 2, 470);
      ctx.textAlign = "left";
    },
    [],
  );

  return (
    <group position={[0, -0.25, 0]} rotation={[0.12, -0.18, 0]}>
      {/* White & Royal Blue 3D Printer Body */}
      <RoundedBox3D
        width={3.1}
        height={1.15}
        depth={2.1}
        radius={0.2}
        color="#FFFFFF"
        position={[0, 0.35, -0.35]}
      />
      <RoundedBox3D
        width={3.16}
        height={0.32}
        depth={2.14}
        radius={0.14}
        color={QT_BLUE_COLORS.brand}
        position={[0, 0.72, -0.35]}
      />
      {/* Paper ejection slot */}
      <RoundedBox3D
        width={2.1}
        height={0.14}
        depth={0.18}
        radius={0.04}
        color="#0F172A"
        position={[0, 0.1, 0.68]}
      />

      {/* Ejecting Report Cards fanning out cleanly */}
      {Array.from({ length: CARD_COUNT }).map((_, i) => {
        const ejectStart = i * 10;
        const sp = spring({
          frame: Math.max(0, localFrame - ejectStart),
          fps,
          config: { damping: 14, mass: 0.45, stiffness: 155 },
        });
        if (localFrame < ejectStart) return null;

        const spreadX = (i - (CARD_COUNT - 1) / 2) * 0.42;
        const z = interpolate(sp, [0, 1], [0.55, 1.35 + i * 0.08]);
        const y = interpolate(sp, [0, 0.4, 1], [0.08, 0.25, -0.68 + i * 0.04]);
        const rotX = interpolate(sp, [0, 1], [-0.2, -1.08]);
        const rotZ = spreadX * -0.18;

        return (
          <group
            key={i}
            position={[spreadX * sp, y, z]}
            rotation={[rotX, 0, rotZ]}
          >
            <RoundedBox3D width={1.25} height={1.58} depth={0.028} radius={0.06} color="#FFFFFF">
              <mesh position={[0, 0, 0.018]}>
                <planeGeometry args={[1.18, 1.5]} />
                <meshBasicMaterial map={cardTex} />
              </mesh>
            </RoundedBox3D>
          </group>
        );
      })}
    </group>
  );
};

/**
 * Shared White & Blue 3D Phone for Reels 3, 4, and 5 supporting
 * marksEntry, parentPortal, allInOne, and followups modes.
 */
export const PhonePlatform3D: React.FC<{
  readonly mode: "marksEntry" | "parentPortal" | "allInOne" | "followups";
  readonly localFrame: number;
  readonly idleAmplitude?: number;
  readonly position?: readonly [number, number, number];
  readonly rotation?: readonly [number, number, number];
  readonly scale?: number;
}> = ({
  mode,
  localFrame,
  idleAmplitude = 0.75,
  position = [0, 0.14, 0],
  rotation = [0.04, -0.12, 0],
  scale = 0.62,
}) => {
  const logoImg = useStaticHtmlImage("logo/quantumtechdigital_logo.jpeg");
  const { advance } = useThree();
  const stepFrame = Math.floor(localFrame / 2);

  const screenTex = useCanvasTexture(
    720,
    1520,
    (ctx, w, h) => {
      ctx.fillStyle = "#F8FAFF";
      ctx.fillRect(0, 0, w, h);

      // Header
      ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
      drawRoundedRect(ctx, 24, 52, w - 48, 168, 32);
      ctx.fill();

      if (logoImg) {
        ctx.save();
        drawRoundedRect(ctx, 48, 78, 50, 50, 12);
        ctx.clip();
        ctx.drawImage(logoImg, 48, 78, 50, 50);
        ctx.restore();
      }

      ctx.fillStyle = QT_BLUE_COLORS.white;
      ctx.font = `800 25px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("Quantum Tech Digital", 112, 100);
      ctx.fillStyle = "#93C5FD";
      ctx.font = `600 18px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("School Management Platform", 112, 126);

      // Mode subtitle bar
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      drawRoundedRect(ctx, 48, 146, w - 96, 52, 14);
      ctx.fill();
      ctx.fillStyle = "#38BDF8";
      ctx.font = `700 21px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;

      const barTitle =
        mode === "marksEntry"
          ? "Marks Entry • Class 9-A"
          : mode === "parentPortal"
            ? "Parent Portal • Exam Result"
            : mode === "allInOne"
              ? "All-in-One School Hub"
              : "Admissions • Today's Follow-ups";
      ctx.fillText(barTitle, 68, 180);

      if (mode === "marksEntry") {
        const rows = [
          { sub: "Mathematics", m: "92", g: "A+" },
          { sub: "Science", m: "88", g: "A+" },
          { sub: "Hindi", m: "94", g: "A+" },
          { sub: "English", m: "85", g: "A" },
        ];
        const filled = Math.min(4, Math.floor(localFrame / 16) + 1);
        const autoDone = localFrame >= 76;

        rows.forEach((r, idx) => {
          const ry = 250 + idx * 165;
          ctx.fillStyle = QT_BLUE_COLORS.white;
          drawRoundedRect(ctx, 32, ry, w - 64, 140, 24);
          ctx.fill();
          ctx.strokeStyle = idx < filled ? QT_BLUE_COLORS.brand : QT_BLUE_COLORS.borderBlue;
          ctx.lineWidth = 3;
          drawRoundedRect(ctx, 32, ry, w - 64, 140, 24);
          ctx.stroke();

          ctx.fillStyle = QT_BLUE_COLORS.ink;
          ctx.font = `700 28px "${FONT_LATIN}", sans-serif`;
          ctx.fillText(r.sub, 60, ry + 62);
          ctx.fillStyle = QT_BLUE_COLORS.muted;
          ctx.font = `600 21px "${FONT_LATIN}", sans-serif`;
          ctx.fillText("Max Marks: 100", 60, ry + 102);

          ctx.fillStyle = idx < filled ? "#DBEAFE" : "#F1F5F9";
          drawRoundedRect(ctx, w - 210, ry + 34, 150, 72, 18);
          ctx.fill();
          ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
          ctx.font = `800 32px "${FONT_LATIN}", sans-serif`;
          ctx.fillText(idx < filled ? r.m : "--", w - 156, ry + 82);
        });

        // Auto summary card
        ctx.fillStyle = autoDone ? QT_BLUE_COLORS.brand : "#E2E8F0";
        drawRoundedRect(ctx, 32, 940, w - 64, 210, 28);
        ctx.fill();
        ctx.fillStyle = autoDone ? QT_BLUE_COLORS.white : QT_BLUE_COLORS.muted;
        ctx.font = `800 32px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
        ctx.fillText(autoDone ? "Total: 359/400 • 89.8%" : "Calculating...", 64, 1020);
        ctx.font = `700 28px "${FONT_LATIN}", sans-serif`;
        ctx.fillText(autoDone ? "Grade A+ • Rank #2 • Print Ready ✓" : "Auto Total & Rank", 64, 1090);
      } else if (mode === "parentPortal") {
        ctx.fillStyle = QT_BLUE_COLORS.white;
        drawRoundedRect(ctx, 32, 250, w - 64, 340, 30);
        ctx.fill();
        ctx.strokeStyle = QT_BLUE_COLORS.brand;
        ctx.lineWidth = 4;
        drawRoundedRect(ctx, 32, 250, w - 64, 340, 30);
        ctx.stroke();

        ctx.fillStyle = QT_BLUE_COLORS.brand;
        ctx.font = `800 24px "${FONT_LATIN}", sans-serif`;
        ctx.fillText("ANNUAL RESULT PUBLISHED ✓", 64, 310);

        ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
        ctx.font = `800 42px "${FONT_LATIN}", sans-serif`;
        ctx.fillText("Aarav Sharma", 64, 378);
        ctx.fillStyle = QT_BLUE_COLORS.muted;
        ctx.font = `600 24px "${FONT_LATIN}", sans-serif`;
        ctx.fillText("Class 9-A • Roll #01", 64, 422);

        ctx.fillStyle = "#DCFCE7";
        drawRoundedRect(ctx, 64, 464, w - 128, 86, 22);
        ctx.fill();
        ctx.fillStyle = QT_BLUE_COLORS.ok;
        ctx.font = `800 34px "${FONT_LATIN}", sans-serif`;
        ctx.fillText("91.3% • RANK #2 • PASS ✓", 96, 518);

        const items = ["✓ Exam Schedule Published", "✓ Digital Admit Card Ready", "✓ Seating Plan Assigned"];
        items.forEach((it, i) => {
          const y = 630 + i * 130;
          ctx.fillStyle = QT_BLUE_COLORS.white;
          drawRoundedRect(ctx, 32, y, w - 64, 106, 24);
          ctx.fill();
          ctx.strokeStyle = QT_BLUE_COLORS.borderBlue;
          ctx.lineWidth = 2.5;
          drawRoundedRect(ctx, 32, y, w - 64, 106, 24);
          ctx.stroke();
          ctx.fillStyle = QT_BLUE_COLORS.ink;
          ctx.font = `700 28px "${FONT_LATIN}", sans-serif`;
          ctx.fillText(it, 64, y + 64);
        });
      } else if (mode === "allInOne") {
        const modules = [
          { t: "Admission → TC", s: "100% Digital Records" },
          { t: "Attendance & Fees", s: "Auto Alerts & UPI Direct" },
          { t: "Exams & Staff Salary", s: "1-Click Report & Payroll" },
          { t: "Excel Data Import", s: "पुराना डेटा 1 फ़ाइल में अपलोड ✓" },
        ];
        modules.forEach((m, i) => {
          const y = 248 + i * 210;
          ctx.fillStyle = i === 3 ? "#DBEAFE" : QT_BLUE_COLORS.white;
          drawRoundedRect(ctx, 32, y, w - 64, 180, 26);
          ctx.fill();
          ctx.strokeStyle = QT_BLUE_COLORS.brand;
          ctx.lineWidth = 3;
          drawRoundedRect(ctx, 32, y, w - 64, 180, 26);
          ctx.stroke();

          ctx.fillStyle = QT_BLUE_COLORS.brandDeep;
          ctx.font = `800 32px "${FONT_LATIN}", sans-serif`;
          ctx.fillText(m.t, 64, y + 76);
          ctx.fillStyle = QT_BLUE_COLORS.brand;
          ctx.font = `600 24px "${FONT_DEVANAGARI}", "${FONT_LATIN}", sans-serif`;
          ctx.fillText(m.s, 64, y + 130);
        });
      } else {
        // followups mode
        const leads = [
          { name: "Rahul Verma (Class 5)", src: "Walk-in", doneAt: 35 },
          { name: "Sunita Devi (Class 8)", src: "Parent Ref", doneAt: 75 },
          { name: "Amit Tiwari (Class 3)", src: "Banner Ad", doneAt: 115 },
          { name: "Pooja Singh (Class 6)", src: "WhatsApp", doneAt: 155 },
        ];
        leads.forEach((l, i) => {
          const y = 248 + i * 206;
          const called = localFrame >= l.doneAt;
          ctx.fillStyle = QT_BLUE_COLORS.white;
          drawRoundedRect(ctx, 32, y, w - 64, 178, 26);
          ctx.fill();
          ctx.strokeStyle = called ? QT_BLUE_COLORS.ok : QT_BLUE_COLORS.brand;
          ctx.lineWidth = 3;
          drawRoundedRect(ctx, 32, y, w - 64, 178, 26);
          ctx.stroke();

          ctx.fillStyle = QT_BLUE_COLORS.ink;
          ctx.font = `800 28px "${FONT_LATIN}", sans-serif`;
          ctx.fillText(l.name, 60, y + 66);
          ctx.fillStyle = QT_BLUE_COLORS.brand;
          ctx.font = `600 22px "${FONT_LATIN}", sans-serif`;
          ctx.fillText(`Source: ${l.src}`, 60, y + 118);

          ctx.fillStyle = called ? "#DCFCE7" : "#DBEAFE";
          drawRoundedRect(ctx, w - 216, y + 54, 160, 62, 20);
          ctx.fill();
          ctx.fillStyle = called ? QT_BLUE_COLORS.ok : QT_BLUE_COLORS.brand;
          ctx.font = `800 22px "${FONT_LATIN}", sans-serif`;
          ctx.fillText(called ? "CALLED ✓" : "CALL NOW", w - 196, y + 94);
        });
      }

      // Footer
      ctx.fillStyle = QT_BLUE_COLORS.muted;
      ctx.font = `600 19px "${FONT_LATIN}", sans-serif`;
      ctx.fillText("Quantum Tech Digital • School Management Platform", 92, 1410);
      ctx.fillStyle = "rgba(15, 23, 42, 0.25)";
      drawRoundedRect(ctx, w / 2 - 110, h - 38, 220, 10, 5);
      ctx.fill();
    },
    [mode, stepFrame, logoImg],
  );

  useLayoutEffect(() => {
    if (logoImg) advance(performance.now());
  }, [logoImg, advance]);

  const yawIdle = Math.sin(localFrame * 0.045) * 0.07 * idleAmplitude;
  const pitchIdle = Math.cos(localFrame * 0.035) * 0.035 * idleAmplitude;

  return (
    <group
      position={position}
      rotation={[rotation[0] + pitchIdle, rotation[1] + yawIdle, rotation[2]]}
      scale={scale}
    >
      <RoundedBox3D
        width={2.18}
        height={4.48}
        depth={0.18}
        radius={0.3}
        color={QT_BLUE_COLORS.brand}
        emissive={QT_BLUE_COLORS.brand}
        emissiveIntensity={0.28}
        roughness={0.25}
        metalness={0.55}
      />
      <RoundedBox3D
        width={2.1}
        height={4.4}
        depth={0.22}
        radius={0.28}
        color="#F8FAFF"
        roughness={0.22}
        metalness={0.18}
      />
      <mesh position={[0, 0, 0.118]}>
        <planeGeometry args={[1.9, 4.06]} />
        <meshBasicMaterial map={screenTex} />
      </mesh>
      <RoundedBox3D
        width={0.44}
        height={0.08}
        depth={0.02}
        radius={0.04}
        color="#0F172A"
        position={[0, 1.94, 0.125]}
      />
    </group>
  );
};
