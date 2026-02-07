import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
} from "remotion";
import { ParkingLot } from "../components/backgrounds/ParkingLot";
import { FreshParkStand } from "../components/elements/FreshParkStand";
import { SunRays } from "../components/effects/SunRays";
import { FreshParkLogo } from "../components/ui/Logo";
import { BasketCarousel } from "../components/elements/Baskets";
import { Sparkles } from "../components/effects/Sparkles";
import { SlideTransition } from "../transitions/SlideTransition";

// Scene 2.1: Découverte du Stand (frames 0-180 local, 360-540 global)
const DecouverteStand: React.FC = () => {
  const frame = useCurrentFrame();

  const parkingFade = interpolate(frame, [0, 40], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <SlideTransition startFrame={0} duration={40} direction="diagonal">
        <AbsoluteFill style={{ opacity: parkingFade }}>
          <ParkingLot />
        </AbsoluteFill>
      </SlideTransition>

      {/* FreshPark Stand */}
      <FreshParkStand entryFrame={60} x={960} y={580} />

      {/* Sun rays */}
      <SunRays startFrame={120} />

      {/* Logo */}
      {frame >= 130 && (
        <div
          style={{
            position: "absolute",
            top: 60,
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <FreshParkLogo entryFrame={130} glow={true} />
        </div>
      )}
    </AbsoluteFill>
  );
};

// Scene 2.2: Les Paniers Magiques (frames 0-210 local, 540-750 global)
const PaniersMagiques: React.FC = () => {
  const frame = useCurrentFrame();

  const zoom = interpolate(frame, [0, 60], [1, 1.05], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #2D5A27 0%, #1a3a18 100%)",
        transform: `scale(${zoom})`,
      }}
    >
      {/* Decorative background circles */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
        }}
      >
        {[200, 600, 1400, 1700].map((x, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: 100 + i * 80,
              width: 300,
              height: 300,
              borderRadius: "50%",
              backgroundColor: "#8BC34A10",
            }}
          />
        ))}
      </div>

      {/* Title */}
      {frame >= 120 && (
        <div
          style={{
            position: "absolute",
            top: 50,
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: interpolate(frame, [120, 145], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: "system-ui",
              fontWeight: 800,
              fontSize: 42,
              color: "#FFF8E7",
              textShadow: "2px 2px 0px #1E3A5F",
              whiteSpace: "nowrap",
            }}
          >
            Baskets for every taste
          </span>
        </div>
      )}

      {/* Baskets */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <BasketCarousel basketEntryStart={40} labelStart={120} />
      </div>

      {/* Sparkles */}
      <Sparkles
        startFrame={160}
        duration={50}
        count={30}
        colors={["#FFD700", "#FFF8E7", "#8BC34A"]}
      />
    </AbsoluteFill>
  );
};

export const Sequence2Solution: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Scene 2.1 */}
      <Sequence durationInFrames={180}>
        <DecouverteStand />
      </Sequence>

      {/* Scene 2.2 */}
      <Sequence from={180} durationInFrames={210}>
        <PaniersMagiques />
      </Sequence>
    </AbsoluteFill>
  );
};
