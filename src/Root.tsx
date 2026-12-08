import { Composition, Folder } from "remotion";
import { BrandIntro } from "./BrandIntro";
import { Wordmark } from "./Wordmark";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BrandIntro"
        component={BrandIntro}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
      <Folder name="Elements">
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
