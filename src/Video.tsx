import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Sequence1Hook } from "./sequences/Sequence1_Hook";
import { Sequence2Solution } from "./sequences/Sequence2_Solution";
import { Sequence3Benefits } from "./sequences/Sequence3_Benefits";
import { Sequence4Social } from "./sequences/Sequence4_Social";
import { Sequence5CTA } from "./sequences/Sequence5_CTA";

export const FreshParkTrailer: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#FFF8E7" }}>
      {/* Background music */}
      <Sequence from={0} durationInFrames={1860}>
        <Audio src={staticFile("audio/background-music.mp3")} volume={0.35} />
      </Sequence>

      {/* SEQUENCE 1: HOOK (0-420, 420f) */}
      <Sequence from={0} durationInFrames={420}>
        <Sequence1Hook />
      </Sequence>

      {/* SÉQUENCE 2: SOLUTION (420-1239, 819f) */}
      <Sequence from={420} durationInFrames={819}>
        <Sequence2Solution />
      </Sequence>

      {/* SÉQUENCE 3: BÉNÉFICES (1239-1709, 470f) */}
      <Sequence from={1239} durationInFrames={470}>
        <Sequence3Benefits />
      </Sequence>

      {/* SÉQUENCE 4: SOCIAL PROOF (1709-1949, 240f) */}
      <Sequence from={1709} durationInFrames={240}>
        <Sequence4Social />
      </Sequence>

      {/* SÉQUENCE 5: CTA FINAL (1949-2249, 300f) */}
      <Sequence from={1949} durationInFrames={300}>
        <Sequence5CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
