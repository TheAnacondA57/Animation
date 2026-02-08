import "./index.css";
import { Composition } from "remotion";
import { FreshParkTrailer } from "./Video";
import { Sequence1Hook } from "./sequences/Sequence1_Hook";
import { Sequence2Solution } from "./sequences/Sequence2_Solution";
import { Sequence3Benefits } from "./sequences/Sequence3_Benefits";
import { Sequence4Social } from "./sequences/Sequence4_Social";
import { Sequence5CTA } from "./sequences/Sequence5_CTA";
import {
  DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from "./lib/constants";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Composition principale - Trailer complet */}
      <Composition
        id="FreshParkTrailer"
        component={FreshParkTrailer}
        durationInFrames={DURATION_IN_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      {/* Preview compositions pour tests individuels */}
      <Composition
        id="Sequence1-Hook"
        component={Sequence1Hook}
        durationInFrames={420}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="Sequence2-Solution"
        component={Sequence2Solution}
        durationInFrames={819}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="Sequence3-Benefits"
        component={Sequence3Benefits}
        durationInFrames={470}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="Sequence4-Social"
        component={Sequence4Social}
        durationInFrames={240}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="Sequence5-CTA"
        component={Sequence5CTA}
        durationInFrames={300}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
