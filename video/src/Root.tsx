import { Composition } from "remotion";
import { Intro, INTRO_FRAMES, FPS } from "./Intro";

export const Root = () => (
  <>
    <Composition id="Intro" component={Intro} durationInFrames={INTRO_FRAMES} fps={FPS} width={1920} height={1080} />
    <Composition id="IntroSquare" component={Intro} durationInFrames={INTRO_FRAMES} fps={FPS} width={1080} height={1080} />
  </>
);
