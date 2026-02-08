import {
  AbsoluteFill,
  interpolate,
  Sequence,
  useCurrentFrame,
  Easing,
  spring,
  useVideoConfig,
} from "remotion";
import { ParkingLot } from "../components/backgrounds/ParkingLot";
import { FreshParkStand } from "../components/elements/FreshParkStand";
import { SunRays } from "../components/effects/SunRays";
import { FreshParkLogo } from "../components/ui/Logo";
import { BasketCarousel } from "../components/elements/Baskets";
import { Sparkles } from "../components/effects/Sparkles";
import { SlideTransition } from "../transitions/SlideTransition";
import { OfficeInterior } from "../components/backgrounds/OfficeInterior";
import { OfficePlant } from "../components/elements/OfficePlant";
import { OfficeEmployee } from "../components/characters/OfficeEmployee";
import { FoodTruck } from "../components/elements/FoodTruck";
import { ProducePath } from "../components/elements/ProducePath";
import { FloatingParticles } from "../components/effects/Particles";

// Scene 2.1: Découverte du Stand (frames 0-180 local)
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

// Scene 2.2: Les Paniers Magiques (frames 0-288 local, +108f hold)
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

      {/* Sparkles — extended to cover the 4s hold */}
      <Sparkles
        startFrame={150}
        duration={130}
        count={30}
        colors={["#FFD700", "#FFF8E7", "#8BC34A"]}
      />
    </AbsoluteFill>
  );
};

// Scene 2.3: Jardin Bureau — Office Garden (frames 0-351 local, slowed 50% + 4s text hold)
const JardinBureau: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 4: Zoom out (128-180)
  const zoomScale = interpolate(frame, [128, 180], [1, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const zoomY = interpolate(frame, [128, 180], [0, -220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Phase 5: Fade out (341-351)
  const fadeOut = interpolate(frame, [341, 351], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Outdoor scene fade in
  const outdoorOpacity = interpolate(frame, [135, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Text overlay (Phase 5: 165-243)
  const textOpacity = interpolate(frame, [165, 188], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const textScale = frame >= 165
    ? spring({ frame: frame - 165, fps, config: { damping: 10, stiffness: 100 } })
    : 0;

  return (
    <AbsoluteFill style={{ opacity: fadeOut, backgroundColor: "#E8F5E9" }}>
      {/* Green floating particles during plant growth */}
      <FloatingParticles
        count={10}
        colors={["#8BC34A30", "#4CAF5020", "#66BB6A20"]}
        speed={0.6}
      />

      {/* Office scene (zooms out into top half) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoomScale}) translateY(${zoomY}px)`,
          transformOrigin: "center center",
        }}
      >
        {/* Phase 1: Office reveal (0-60) */}
        <OfficeInterior entryFrame={0} />

        {/* "OFFICE" label — prominent top-left badge */}
        {frame >= 20 && (
          <div
            style={{
              position: "absolute",
              top: 40,
              left: 60,
              opacity: interpolate(frame, [20, 40], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              transform: `scale(${frame >= 20 ? spring({ frame: frame - 20, fps, config: { damping: 10, stiffness: 120 } }) : 0})`,
            }}
          >
            <div
              style={{
                backgroundColor: "#1E3A5F",
                borderRadius: 14,
                padding: "12px 36px",
                boxShadow: "0 6px 24px rgba(0,0,0,0.3)",
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <span style={{ fontSize: 36 }}>🏢</span>
              <span
                style={{
                  fontFamily: "system-ui",
                  fontWeight: 900,
                  fontSize: 44,
                  color: "#FFF8E7",
                  letterSpacing: 6,
                }}
              >
                OFFICE
              </span>
            </div>
          </div>
        )}

        {/* Phase 2: Plants grow (45-112), staggered 15f per desk */}
        <OfficePlant type="tomato" growStartFrame={45} x={170} y={300} />
        <OfficePlant type="strawberry" growStartFrame={60} x={730} y={300} />
        <OfficePlant type="herbs" growStartFrame={75} x={1290} y={300} />

        {/* Phase 3: Employees appear (82-150) */}
        {frame >= 82 && (
          <div
            style={{
              opacity: interpolate(frame, [82, 105], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <OfficeEmployee poloColor="#3498DB" action="watering" x={310} y={420} scale={1} />
          </div>
        )}
        {frame >= 98 && (
          <div
            style={{
              opacity: interpolate(frame, [98, 120], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <OfficeEmployee poloColor="#E67E22" action="picking" x={870} y={420} scale={1} />
          </div>
        )}
        {frame >= 112 && (
          <div
            style={{
              opacity: interpolate(frame, [112, 135], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <OfficeEmployee poloColor="#9B59B6" action="standing" x={1430} y={420} scale={1} />
          </div>
        )}
      </div>

      {/* Outdoor scene with food truck (Phase 4: appears as camera zooms out) */}
      {frame >= 135 && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: 420,
            opacity: outdoorOpacity,
            overflow: "hidden",
          }}
        >
          {/* Outdoor background */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, #C8E6C9 0%, #A5D6A7 40%, #8D6E63 90%)",
            }}
          />
          {/* Simple grass/ground */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              width: "100%",
              height: 80,
              backgroundColor: "#5D4037",
            }}
          />
          {/* Sidewalk */}
          <div
            style={{
              position: "absolute",
              bottom: 60,
              width: "100%",
              height: 30,
              backgroundColor: "#BDBDBD",
            }}
          />

          {/* FreshPark food truck */}
          <FoodTruck x={780} y={180} glowStartFrame={frame >= 188 ? 0 : 9999} />

          {/* Produce path + items */}
          <ProducePath drawStartFrame={142} produceStartFrame={158} duration={60} />
        </div>
      )}

      {/* Phase 5: Text overlay (165-243) */}
      {frame >= 165 && (
        <div
          style={{
            position: "absolute",
            bottom: 440,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            opacity: textOpacity,
            transform: `scale(${textScale})`,
          }}
        >
          <div
            style={{
              backgroundColor: "#1E3A5FE8",
              borderRadius: 16,
              padding: "14px 40px",
              boxShadow: "0 6px 24px rgba(0,0,0,0.25)",
            }}
          >
            <span
              style={{
                fontFamily: "system-ui",
                fontWeight: 900,
                fontSize: 38,
                color: "#FFF8E7",
              }}
            >
              Grown upstairs, enjoyed downstairs
            </span>
          </div>
          <div
            style={{
              backgroundColor: "#2D5A27D0",
              borderRadius: 10,
              padding: "8px 24px",
            }}
          >
            <span
              style={{
                fontFamily: "system-ui",
                fontWeight: 600,
                fontSize: 22,
                color: "#C8E6C9",
              }}
            >
              {"From your desk to FreshPark's truck"}
            </span>
          </div>
        </div>
      )}

      {/* Sparkles finish (Phase 5, extended for text hold) */}
      <Sparkles
        startFrame={180}
        duration={160}
        count={25}
        colors={["#FFD700", "#8BC34A", "#FFF8E7"]}
        fullScreen
      />
    </AbsoluteFill>
  );
};

export const Sequence2Solution: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Scene 2.1: Stand discovery (180f) */}
      <Sequence durationInFrames={180}>
        <DecouverteStand />
      </Sequence>

      {/* Scene 2.2: Magic baskets (288f, +108f hold for 4s display) */}
      <Sequence from={180} durationInFrames={288}>
        <PaniersMagiques />
      </Sequence>

      {/* Scene 2.3: Office garden (351f, +108f text hold) */}
      <Sequence from={468} durationInFrames={351}>
        <JardinBureau />
      </Sequence>
    </AbsoluteFill>
  );
};
