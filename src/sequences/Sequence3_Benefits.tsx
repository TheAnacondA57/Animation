import {
  AbsoluteFill,
  interpolate,
  spring,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { FranceMapScene } from "../components/backgrounds/FranceMap";
import { AnimatedCounter } from "../components/ui/Counter";
import { GiantSmartphone } from "../components/elements/Smartphone";
import { PageTurn } from "../transitions/PageTurn";

// Scene 3.1: Gain de Temps (frames 0-160 local)
const GainDeTemps: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Labels stamp effect
  const stampScale = (delay: number) => {
    const f = frame - delay;
    if (f < 0) return 0;
    return spring({ frame: f, fps, config: { damping: 8, stiffness: 150 } });
  };

  return (
    <PageTurn startFrame={0} duration={30}>
      <AbsoluteFill style={{ backgroundColor: "#FFF8E7" }}>
        {/* Split screen */}
        <div style={{ display: "flex", width: "100%", height: "100%" }}>
          {/* AVANT */}
          <div
            style={{
              flex: 1,
              position: "relative",
              overflow: "hidden",
              filter: "grayscale(60%) brightness(0.8)",
              opacity: interpolate(frame, [30, 50], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "linear-gradient(180deg, #8B8B8B 0%, #6B6B6B 100%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 20,
                padding: 40,
              }}
            >
              {/* Supermarket scene */}
              <div style={{ fontSize: 80 }}>🏪</div>
              <div style={{ display: "flex", gap: 8 }}>
                {Array.from({ length: 6 }, (_, i) => (
                  <span key={i} style={{ fontSize: 24 }}>🧍</span>
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginTop: 10,
                }}
              >
                <span style={{ fontSize: 50 }}>😩</span>
                <span style={{ fontSize: 40 }}>🛒</span>
              </div>
              {/* Clock */}
              <div
                style={{
                  backgroundColor: "#FF444490",
                  borderRadius: 12,
                  padding: "8px 20px",
                  fontFamily: "system-ui",
                  fontWeight: 800,
                  fontSize: 32,
                  color: "#FFF",
                }}
              >
                20:30
              </div>

              {/* AVANT stamp */}
              <div
                style={{
                  position: "absolute",
                  top: 30,
                  left: 30,
                  transform: `scale(${stampScale(70)}) rotate(-12deg)`,
                  border: "4px solid #FF4444",
                  borderRadius: 8,
                  padding: "6px 16px",
                  fontFamily: "system-ui",
                  fontWeight: 900,
                  fontSize: 28,
                  color: "#FF4444",
                }}
              >
                BEFORE
              </div>
            </div>
            {/* Vignette */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                boxShadow: "inset 0 0 100px rgba(0,0,0,0.4)",
                pointerEvents: "none",
              }}
            />
          </div>

          {/* Divider */}
          <div
            style={{
              width: 6,
              backgroundColor: "#1E3A5F",
              zIndex: 10,
            }}
          />

          {/* APRÈS */}
          <div
            style={{
              flex: 1,
              position: "relative",
              overflow: "hidden",
              filter: "saturate(1.2) brightness(1.1)",
              opacity: interpolate(frame, [50, 70], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                background: "linear-gradient(180deg, #C8E6C9 0%, #A5D6A7 100%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 20,
                padding: 40,
              }}
            >
              <div style={{ fontSize: 80 }}>🌿</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 50 }}>😊</span>
                <span style={{ fontSize: 40 }}>🥬</span>
              </div>
              {/* Clock */}
              <div
                style={{
                  backgroundColor: "#4CAF5090",
                  borderRadius: 12,
                  padding: "8px 20px",
                  fontFamily: "system-ui",
                  fontWeight: 800,
                  fontSize: 32,
                  color: "#FFF",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                18:50 ✅
              </div>

              {/* APRÈS stamp */}
              <div
                style={{
                  position: "absolute",
                  top: 30,
                  right: 30,
                  transform: `scale(${stampScale(80)}) rotate(8deg)`,
                  border: "4px solid #4CAF50",
                  borderRadius: 8,
                  padding: "6px 16px",
                  fontFamily: "system-ui",
                  fontWeight: 900,
                  fontSize: 28,
                  color: "#4CAF50",
                }}
              >
                AFTER
              </div>
            </div>
            {/* Glow */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                boxShadow: "inset 0 0 60px rgba(139, 195, 74, 0.2)",
                pointerEvents: "none",
              }}
            />
          </div>
        </div>

        {/* Time saved banner */}
        {frame >= 100 && (
          <div
            style={{
              position: "absolute",
              bottom: 60,
              width: "100%",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                backgroundColor: "#1E3A5F",
                borderRadius: 20,
                padding: "16px 48px",
                display: "flex",
                alignItems: "center",
                gap: 16,
                boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
                transform: `scale(${spring({
                  frame: frame - 100,
                  fps,
                  config: { damping: 8, stiffness: 100 },
                })})`,
              }}
            >
              <span style={{ fontSize: 36 }}>⏱️</span>
              <span
                style={{
                  fontFamily: "system-ui",
                  fontWeight: 900,
                  fontSize: 36,
                  color: "#FFD700",
                }}
              >
                Save{" "}
                <AnimatedCounter
                  from={0}
                  to={40}
                  startFrame={110}
                  duration={20}
                  suffix=" minutes"
                  color="#FFD700"
                  fontSize={36}
                />{" "}
                every evening!
              </span>
            </div>
          </div>
        )}
      </AbsoluteFill>
    </PageTurn>
  );
};

// Scene 3.2: 100% Bio Local (frames 0-150 local)
const BioLocal: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <FranceMapScene startFrame={30} />

      {/* Distance counter */}
      {frame >= 110 && (
        <div
          style={{
            position: "absolute",
            bottom: 80,
            width: "100%",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: "#1E3A5FE0",
              borderRadius: 16,
              padding: "12px 36px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
            }}
          >
            <span
              style={{
                fontFamily: "system-ui",
                fontWeight: 700,
                fontSize: 28,
                color: "#FFF8E7",
              }}
            >
              🌱 100% Organic • Local Farmers
            </span>
            <br />
            <span
              style={{
                fontFamily: "system-ui",
                fontSize: 22,
                color: "#8BC34A",
              }}
            >
              Less than{" "}
              <AnimatedCounter
                from={300}
                to={30}
                startFrame={115}
                duration={25}
                suffix=" miles"
                color="#FFD700"
                fontSize={28}
              />{" "}
              from your plate
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Scene 3.3: Simple & Pratique (frames 0-160 local)
const SimplePratique: React.FC = () => {
  const frame = useCurrentFrame();

  // Zoom-out entry
  const entryScale = interpolate(frame, [0, 30], [5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const entryOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #E8F5E9 0%, #FFF8E7 50%, #FFF3E0 100%)",
        transform: `scale(${entryScale})`,
        opacity: entryOpacity,
      }}
    >
      {/* Floating text */}
      {frame >= 50 && (
        <div
          style={{
            position: "absolute",
            left: 100,
            top: 200,
            opacity: interpolate(frame, [50, 70], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              fontFamily: "system-ui",
              fontWeight: 900,
              fontSize: 48,
              color: "#1E3A5F",
            }}
          >
            📱 3 taps,
          </div>
          <div
            style={{
              fontFamily: "system-ui",
              fontWeight: 900,
              fontSize: 48,
              color: "#FF6B35",
            }}
          >
            {"that's it!"}
          </div>
        </div>
      )}

      {/* Smartphone */}
      <GiantSmartphone
        entryFrame={30}
        step1Tap={50}
        step2Start={90}
        step2Tap={100}
        step3Start={130}
      />

      {/* Confirmation message */}
      {frame >= 140 && (
        <div
          style={{
            position: "absolute",
            left: 80,
            bottom: 120,
            opacity: interpolate(frame, [140, 155], [0, 1], {
              extrapolateRight: "clamp",
            }),
            transform: `scale(${interpolate(frame, [140, 155], [0.8, 1], {
              extrapolateRight: "clamp",
            })})`,
          }}
        >
          <div
            style={{
              backgroundColor: "#4CAF50",
              borderRadius: 16,
              padding: "14px 28px",
              fontFamily: "system-ui",
              fontWeight: 700,
              fontSize: 22,
              color: "#FFF",
              boxShadow: "0 4px 15px rgba(76, 175, 80, 0.4)",
            }}
          >
            ✅ Ready to pick up when you leave the office
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Sequence3Benefits: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Scene 3.1: Time savings (160f, trimmed from 180) */}
      <Sequence durationInFrames={160}>
        <GainDeTemps />
      </Sequence>

      {/* Scene 3.2: Organic local (150f, unchanged) */}
      <Sequence from={160} durationInFrames={150}>
        <BioLocal />
      </Sequence>

      {/* Scene 3.3: Simple & practical (160f, trimmed from 180) */}
      <Sequence from={310} durationInFrames={160}>
        <SimplePratique />
      </Sequence>
    </AbsoluteFill>
  );
};
