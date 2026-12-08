import { Composition, Folder } from "remotion";
import { BrandIntro } from "./BrandIntro";
import { TrueTymProductVideo } from "./TrueTymProductVideo";
import { Wordmark } from "./Wordmark";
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
