import { Composition, Folder } from "remotion";
import { BrandIntro } from "./BrandIntro";
import { DxySideLogo } from "./dxy/DxySideLogo";
import { DxySideStage } from "./dxy/DxySideStage";
import { waitForDxyFonts } from "./dxy/theme";
import { HookClip } from "./quantumtech/HookClip";
import { Reel01Attendance } from "./quantumtech/Reel01Attendance";
import { Reel02Fees } from "./quantumtech/Reel02Fees";
import { Reel03Results } from "./quantumtech/Reel03Results";
import { Reel04SevenRegisters } from "./quantumtech/Reel04SevenRegisters";
import { Reel05Enquiry } from "./quantumtech/Reel05Enquiry";
import { waitForQuantumFonts } from "./quantumtech/fonts";
import { HOOK_BANK } from "./quantumtech/scripts/hooks";
import { FiveDaysToThirtyMinutes } from "./FiveDaysToThirtyMinutes";
import { OnboardedBeforeDayOne } from "./OnboardedBeforeDayOne";
import { OneEmployeeEndToEnd } from "./OneEmployeeEndToEnd";
import { TrueTymProductVideo } from "./TrueTymProductVideo";
import { TrueTymProductVideo3D } from "./TrueTymProductVideo3D";
import { Wordmark } from "./Wordmark";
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
import { OB01Problem } from "./scenes/ob/OB01Problem";
import { OB02Turn } from "./scenes/ob/OB02Turn";
import { OB03InviteInfo } from "./scenes/ob/OB03InviteInfo";
import { OB04BankDocuments } from "./scenes/ob/OB04BankDocuments";
import { OB05SalaryStructure } from "./scenes/ob/OB05SalaryStructure";
import { OB06DayOne } from "./scenes/ob/OB06DayOne";
import { OB07CTA } from "./scenes/ob/OB07CTA";
import { OE1Questions } from "./scenes/oe/OE1Questions";
import { OE2DayOne } from "./scenes/oe/OE2DayOne";
import { OE3PunchIn } from "./scenes/oe/OE3PunchIn";
import { OE4ShiftsRoster } from "./scenes/oe/OE4ShiftsRoster";
import { OE5LeaveHolidays } from "./scenes/oe/OE5LeaveHolidays";
import { OE6TimesheetsOvertime } from "./scenes/oe/OE6TimesheetsOvertime";
import { OE7Payday } from "./scenes/oe/OE7Payday";
import { OE8WholeRecord } from "./scenes/oe/OE8WholeRecord";
import { OE9CTA } from "./scenes/oe/OE9CTA";
import { Scene1Chaos } from "./scenes/Scene1Chaos";
import { Scene2Turn } from "./scenes/Scene2Turn";
import { Scene3Attendance } from "./scenes/Scene3Attendance";
import { Scene4Shifts } from "./scenes/Scene4Shifts";
import { Scene5Leave } from "./scenes/Scene5Leave";
import { Scene6Payroll } from "./scenes/Scene6Payroll";
import { Scene7Insight } from "./scenes/Scene7Insight";
import { Scene8CTA } from "./scenes/Scene8CTA";
import { Scene1Chaos3D } from "./scenes3d/Scene1Chaos3D";
import { Scene2Turn3D } from "./scenes3d/Scene2Turn3D";
import { Scene3Attendance3D } from "./scenes3d/Scene3Attendance3D";
import { Scene4Shifts3D } from "./scenes3d/Scene4Shifts3D";
import { Scene5Leave3D } from "./scenes3d/Scene5Leave3D";
import { Scene6Payroll3D } from "./scenes3d/Scene6Payroll3D";
import { Scene7Insight3D } from "./scenes3d/Scene7Insight3D";
import { Scene8CTA3D } from "./scenes3d/Scene8CTA3D";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TrueTymProductVideo"
        component={TrueTymProductVideo}
        durationInFrames={1620}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="TrueTymProductVideo3D"
        component={TrueTymProductVideo3D}
        durationInFrames={1620}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="OneEmployeeEndToEnd"
        component={OneEmployeeEndToEnd}
        durationInFrames={2790}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="FiveDaysToThirtyMinutes"
        component={FiveDaysToThirtyMinutes}
        durationInFrames={2940}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="OnboardedBeforeDayOne"
        component={OnboardedBeforeDayOne}
        durationInFrames={2700}
        fps={30}
        width={1920}
        height={1080}
      />

      <Folder name="Scenes">
        <Composition
          id="Scene1Chaos"
          component={Scene1Chaos}
          durationInFrames={258}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#F6FAF7" },
          }}
        />
        <Composition
          id="Scene2Turn"
          component={Scene2Turn}
          durationInFrames={132}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#FFFFFF" },
          }}
        />
        <Composition
          id="Scene3Attendance"
          component={Scene3Attendance}
          durationInFrames={188}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#F3FBF7" },
          }}
        />
        <Composition
          id="Scene4Shifts"
          component={Scene4Shifts}
          durationInFrames={236}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#FFFFFF" },
          }}
        />
        <Composition
          id="Scene5Leave"
          component={Scene5Leave}
          durationInFrames={140}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#F3FBF7" },
          }}
        />
        <Composition
          id="Scene6Payroll"
          component={Scene6Payroll}
          durationInFrames={226}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#FFFFFF" },
          }}
        />
        <Composition
          id="Scene7Insight"
          component={Scene7Insight}
          durationInFrames={204}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#F3FBF7" },
          }}
        />
        <Composition
          id="Scene8CTA"
          component={Scene8CTA}
          durationInFrames={308}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#1C4E39" },
          }}
        />
      </Folder>

      <Folder name="Scenes3D">
        <Composition
          id="Scene1Chaos3D"
          component={Scene1Chaos3D}
          durationInFrames={258}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#F6FAF7" },
          }}
        />
        <Composition
          id="Scene2Turn3D"
          component={Scene2Turn3D}
          durationInFrames={132}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#FFFFFF" },
          }}
        />
        <Composition
          id="Scene3Attendance3D"
          component={Scene3Attendance3D}
          durationInFrames={188}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#F3FBF7" },
          }}
        />
        <Composition
          id="Scene4Shifts3D"
          component={Scene4Shifts3D}
          durationInFrames={236}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#FFFFFF" },
          }}
        />
        <Composition
          id="Scene5Leave3D"
          component={Scene5Leave3D}
          durationInFrames={140}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#F3FBF7" },
          }}
        />
        <Composition
          id="Scene6Payroll3D"
          component={Scene6Payroll3D}
          durationInFrames={226}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#FFFFFF" },
          }}
        />
        <Composition
          id="Scene7Insight3D"
          component={Scene7Insight3D}
          durationInFrames={204}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#F3FBF7" },
          }}
        />
        <Composition
          id="Scene8CTA3D"
          component={Scene8CTA3D}
          durationInFrames={308}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            style: { backgroundColor: "#1C4E39" },
          }}
        />
      </Folder>

      <Folder name="OneEmployeeScenes">
        <Composition
          id="OE1Questions"
          component={OE1Questions}
          durationInFrames={300}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#FFFFFF" } }}
        />
        <Composition
          id="OE2DayOne"
          component={OE2DayOne}
          durationInFrames={280}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#FFFFFF" } }}
        />
        <Composition
          id="OE3PunchIn"
          component={OE3PunchIn}
          durationInFrames={297}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#F3FBF7" } }}
        />
        <Composition
          id="OE4ShiftsRoster"
          component={OE4ShiftsRoster}
          durationInFrames={351}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#FFFFFF" } }}
        />
        <Composition
          id="OE5LeaveHolidays"
          component={OE5LeaveHolidays}
          durationInFrames={329}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#F3FBF7" } }}
        />
        <Composition
          id="OE6TimesheetsOvertime"
          component={OE6TimesheetsOvertime}
          durationInFrames={272}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#FFFFFF" } }}
        />
        <Composition
          id="OE7Payday"
          component={OE7Payday}
          durationInFrames={341}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#FFFFFF" } }}
        />
        <Composition
          id="OE8WholeRecord"
          component={OE8WholeRecord}
          durationInFrames={282}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#F3FBF7" } }}
        />
        <Composition
          id="OE9CTA"
          component={OE9CTA}
          durationInFrames={422}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ style: { backgroundColor: "#1C4E39" } }}
        />
      </Folder>

      <Folder name="FiveDaysScenes">
        <Composition id="FD01Hook" component={FD01Hook} durationInFrames={172} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#F8FAFC" } }} />
        <Composition id="FD02Attendance" component={FD02Attendance} durationInFrames={212} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#E5E7EB" } }} />
        <Composition id="FD03LeaveLOP" component={FD03LeaveLOP} durationInFrames={254} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#E5E7EB" } }} />
        <Composition id="FD04OvertimeStatutory" component={FD04OvertimeStatutory} durationInFrames={311} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#E5E7EB" } }} />
        <Composition id="FD05PayslipsRedo" component={FD05PayslipsRedo} durationInFrames={277} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#1E242B" } }} />
        <Composition id="FD06TheCost" component={FD06TheCost} durationInFrames={119} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#1E242B" } }} />
        <Composition id="FD07TheCut" component={FD07TheCut} durationInFrames={98} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#FFFFFF" } }} />
        <Composition id="FD08Initiate" component={FD08Initiate} durationInFrames={276} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#FFFFFF" } }} />
        <Composition id="FD09Review" component={FD09Review} durationInFrames={343} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#F3FBF7" } }} />
        <Composition id="FD10RunPayroll" component={FD10RunPayroll} durationInFrames={254} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#FFFFFF" } }} />
        <Composition id="FD11Payslips" component={FD11Payslips} durationInFrames={193} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#F3FBF7" } }} />
        <Composition id="FD12ThePayoff" component={FD12ThePayoff} durationInFrames={190} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#FFFFFF" } }} />
        <Composition id="FD13CTA" component={FD13CTA} durationInFrames={313} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#1C4E39" } }} />
      </Folder>

      <Folder name="OnboardingScenes">
        <Composition id="OB01Problem" component={OB01Problem} durationInFrames={420} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#E5E7EB" } }} />
        <Composition id="OB02Turn" component={OB02Turn} durationInFrames={180} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#F3FBF7" } }} />
        <Composition id="OB03InviteInfo" component={OB03InviteInfo} durationInFrames={360} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#F3FBF7" } }} />
        <Composition id="OB04BankDocuments" component={OB04BankDocuments} durationInFrames={540} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#F3FBF7" } }} />
        <Composition id="OB05SalaryStructure" component={OB05SalaryStructure} durationInFrames={432} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#F3FBF7" } }} />
        <Composition id="OB06DayOne" component={OB06DayOne} durationInFrames={492} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#F3FBF7" } }} />
        <Composition id="OB07CTA" component={OB07CTA} durationInFrames={300} fps={30} width={1920} height={1080} defaultProps={{ style: { backgroundColor: "#1C4E39" } }} />
      </Folder>

      <Folder name="Quantumtech">
        <Composition
          id="Reel01-Attendance"
          component={Reel01Attendance}
          durationInFrames={1185}
          fps={30}
          width={1080}
          height={1920}
          calculateMetadata={({ props }) => ({
            durationInFrames: Math.round(props.durationSeconds * 30),
          })}
          defaultProps={{
            title: "हाज़िरी का रजिस्टर",
            brandName: "Quantum Tech Digital",
            platformTag: "School Management Platform",
            durationSeconds: 39.5,
            voSrc: "audio/quantumtech-reel-1.mp3",
            musicSrc: "",
          }}
        />
        <Composition
          id="Reel02-Fees"
          component={Reel02Fees}
          durationInFrames={1410}
          fps={30}
          width={1080}
          height={1920}
          calculateMetadata={async ({ props }) => {
            await waitForQuantumFonts();
            return {
              durationInFrames: Math.round(props.durationSeconds * 30),
            };
          }}
          defaultProps={{
            title: "किसकी फीस बाकी है?",
            brandName: "Quantum Tech Digital",
            platformTag: "School Management Platform",
            durationSeconds: 47,
            voSrc: "audio/quantumtech-reel-2.mp3",
            musicSrc: "",
            hookId: "default",
          }}
        />
        <Composition
          id="Reel03-Results"
          component={Reel03Results}
          durationInFrames={1230}
          fps={30}
          width={1080}
          height={1920}
          calculateMetadata={async ({ props }) => {
            await waitForQuantumFonts();
            return {
              durationInFrames: Math.round(props.durationSeconds * 30),
            };
          }}
          defaultProps={{
            title: "रिज़ल्ट वाली रात",
            brandName: "Quantum Tech Digital",
            platformTag: "School Management Platform",
            durationSeconds: 41,
            voSrc: "audio/quantumtech-reel-3.mp3",
            musicSrc: "",
            hookId: "default",
          }}
        />
        <Composition
          id="Reel04-SevenRegisters"
          component={Reel04SevenRegisters}
          durationInFrames={1440}
          fps={30}
          width={1080}
          height={1920}
          calculateMetadata={async ({ props }) => {
            await waitForQuantumFonts();
            return {
              durationInFrames: Math.round(props.durationSeconds * 30),
            };
          }}
          defaultProps={{
            title: "सात रजिस्टर",
            brandName: "Quantum Tech Digital",
            platformTag: "School Management Platform",
            durationSeconds: 48,
            voSrc: "audio/quantumtech-reel-4.mp3",
            musicSrc: "",
            hookId: "default",
          }}
        />
        <Composition
          id="Reel05-Enquiry"
          component={Reel05Enquiry}
          durationInFrames={1026}
          fps={30}
          width={1080}
          height={1920}
          calculateMetadata={async ({ props }) => {
            await waitForQuantumFonts();
            return {
              durationInFrames: Math.round(props.durationSeconds * 30),
            };
          }}
          defaultProps={{
            title: "इंक्वायरी बुक",
            brandName: "Quantum Tech Digital",
            platformTag: "School Management Platform",
            durationSeconds: 34.2,
            voSrc: "audio/quantumtech-reel-5.mp3",
            musicSrc: "",
            hookId: "default",
          }}
        />
        <Folder name="Hooks">
          {HOOK_BANK.map((hook) => (
            <Composition
              key={hook.id}
              id={hook.compId}
              component={HookClip}
              durationInFrames={Math.round(hook.durationSeconds * 30)}
              fps={30}
              width={1080}
              height={1920}
              calculateMetadata={async () => {
                await waitForQuantumFonts();
                return {
                  durationInFrames: Math.round(hook.durationSeconds * 30),
                };
              }}
              defaultProps={{
                hookId: hook.id,
                brandName: "Quantum Tech Digital",
                platformTag: "School Management Platform",
              }}
            />
          ))}
        </Folder>
      </Folder>

      <Folder name="DxySide">
        <Composition
          id="DxySideStage"
          component={DxySideStage}
          durationInFrames={195}
          fps={30}
          width={1920}
          height={1080}
          calculateMetadata={async () => {
            await waitForDxyFonts();
            return { durationInFrames: 195 };
          }}
        />
        <Composition
          id="DxySideLogo"
          component={DxySideLogo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          calculateMetadata={async () => {
            await waitForDxyFonts();
            return { durationInFrames: 150 };
          }}
          defaultProps={{ layout: "horizontal" as const }}
        />
        <Composition
          id="DxySideLogo-Vertical"
          component={DxySideLogo}
          durationInFrames={150}
          fps={30}
          width={1080}
          height={1920}
          calculateMetadata={async () => {
            await waitForDxyFonts();
            return { durationInFrames: 150 };
          }}
          defaultProps={{ layout: "stacked" as const }}
        />
      </Folder>

      <Folder name="Elements">
        <Composition
          id="BrandIntro"
          component={BrandIntro}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="Wordmark"
          component={Wordmark}
          durationInFrames={90}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            children: "TrueTym",
            style: {
              fontFamily: "Manrope",
              fontSize: 184,
              fontWeight: 800,
              letterSpacing: "-0.045em",
              color: "#FFFFFF",
            },
          }}
        />
      </Folder>
    </>
  );
};
