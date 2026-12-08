import { Composition, Folder } from "remotion";
import { BrandIntro } from "./BrandIntro";
import { OneEmployeeEndToEnd } from "./OneEmployeeEndToEnd";
import { TrueTymProductVideo } from "./TrueTymProductVideo";
import { Wordmark } from "./Wordmark";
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
        id="OneEmployeeEndToEnd"
        component={OneEmployeeEndToEnd}
        durationInFrames={2790}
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
