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

      {/* SEQUENCE 1: HOOK (0:00 - 0:14) */}
      <Sequence from={0} durationInFrames={420}>
        <Sequence1Hook />
      </Sequence>

      {/* SÉQUENCE 2: SOLUTION (0:14 - 0:27) */}
      <Sequence from={420} durationInFrames={390}>
        <Sequence2Solution />
      </Sequence>

      {/* SÉQUENCE 3: BÉNÉFICES (0:27 - 0:44) */}
      <Sequence from={810} durationInFrames={510}>
        <Sequence3Benefits />
      </Sequence>

      {/* SÉQUENCE 4: SOCIAL PROOF (0:44 - 0:52) */}
      <Sequence from={1320} durationInFrames={240}>
        <Sequence4Social />
      </Sequence>

      {/* SÉQUENCE 5: CTA FINAL (0:52 - 1:02) */}
      <Sequence from={1560} durationInFrames={300}>
        <Sequence5CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
