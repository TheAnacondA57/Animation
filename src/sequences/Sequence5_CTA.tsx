import {
  AbsoluteFill,
  interpolate,
  spring,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { FreshParkLogo } from "../components/ui/Logo";
import { ConfettiRain } from "../components/effects/Confetti";
import { Sparkles } from "../components/effects/Sparkles";

// Floating vegetables orbiting
const FloatingVegetables: React.FC = () => {
  const frame = useCurrentFrame();
  const veggies = ["🥕", "🥬", "🍅", "🥦", "🧅", "🍎", "🥒"];

  return (
    <>
      {veggies.map((v, i) => {
        const angle = (frame * 0.5 + (360 / veggies.length) * i) * (Math.PI / 180);
        const radius = 380;
        const x = 960 + Math.cos(angle) * radius;
        const y = 440 + Math.sin(angle) * radius * 0.4;
        const scale = interpolate(Math.sin(angle), [-1, 1], [0.6, 1]);
        const zIndex = Math.sin(angle) > 0 ? 5 : 1;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              fontSize: 48,
              transform: `translate(-50%, -50%) scale(${scale})`,
              zIndex,
            }}
          >
            {v}
          </div>
        );
      })}
    </>
  );
};

// Scene 5.1: The Big Reveal (frames 0-150 local, 1500-1650 global)
const BigReveal: React.FC = () => {
  const frame = useCurrentFrame();

  // Color explosion
  const explosionProgress = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });

  return (
    <AbsoluteFill>
      {/* Radial color burst */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%,
            #8BC34A ${explosionProgress * 30}%,
            #2D5A27 ${explosionProgress * 60}%,
            #1a3a18 ${explosionProgress * 100}%)`,
        }}
      />

      {/* Decorative rings */}
      {[300, 500, 700].map((r, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: r,
            height: r,
            border: `2px solid #8BC34A${Math.round((0.2 - i * 0.05) * 255)
              .toString(16)
              .padStart(2, "0")}`,
            borderRadius: "50%",
            transform: `translate(-50%, -50%) rotate(${frame * (1 + i * 0.5)}deg)`,
          }}
        />
      ))}

      {/* Floating vegetables */}
      {frame > 30 && <FloatingVegetables />}

      {/* Logo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
        }}
      >
        <FreshParkLogo entryFrame={30} size={1.3} glow={true} />

        {/* Tagline */}
        {frame >= 80 && (
          <div
            style={{
              marginTop: 40,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                fontFamily: "system-ui",
                fontWeight: 900,
                fontSize: 52,
                color: "#FFF8E7",
                textShadow: "4px 4px 0px #2D5A27",
                transform: `translateY(${interpolate(frame, [80, 110], [100, 0], {
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.back(1.5)),
                })}%)`,
                opacity: interpolate(frame, [80, 100], [0, 1], {
                  extrapolateRight: "clamp",
                }),
              }}
            >
              Organic food at your doorstep
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// Scene 5.2: CTA & Contact (frames 0-150 local, 1650-1800 global)
const CTAFinal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const buttonScale = spring({
    frame,
    fps,
    config: { damping: 8, stiffness: 100 },
  });
  const buttonPulse = 1 + Math.sin(frame * 0.15) * 0.03;

  const contactItems = [
    { icon: "🌐", text: "freshpark.fr", delay: 50 },
    { icon: "📧", text: "hello@freshpark.com", delay: 60 },
    { icon: "📱", text: "@freshpark_organic", delay: 70 },
  ];

  // Fade out at end
  const fadeOut = interpolate(frame, [130, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #1a3a18 0%, #2D5A27 50%, #1a3a18 100%)",
        opacity: fadeOut,
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 30%, #8BC34A15 0%, transparent 70%)",
        }}
      />

      {/* CTA Button */}
      <div
        style={{
          position: "absolute",
          top: 180,
          width: "100%",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%)",
            padding: "24px 56px",
            borderRadius: 50,
            boxShadow: "0 10px 30px rgba(255, 107, 53, 0.4), 0 0 0 4px rgba(255, 107, 53, 0.2)",
            transform: `scale(${buttonScale * buttonPulse})`,
            cursor: "pointer",
          }}
        >
          <span
            style={{
              fontFamily: "system-ui",
              fontWeight: 900,
              fontSize: 30,
              color: "#FFF",
              letterSpacing: 1,
            }}
          >
            🚀 Request FreshPark for your workplace
          </span>
        </div>
      </div>

      {/* Contact info */}
      <div
        style={{
          position: "absolute",
          top: 350,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          gap: 60,
        }}
      >
        {contactItems.map((item, i) => {
          const itemOpacity = interpolate(frame - item.delay, [0, 15], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const itemY = interpolate(frame - item.delay, [0, 15], [20, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                opacity: itemOpacity,
                transform: `translateY(${itemY}px)`,
              }}
            >
              <span style={{ fontSize: 28 }}>{item.icon}</span>
              <span
                style={{
                  fontFamily: "system-ui",
                  fontWeight: 600,
                  fontSize: 22,
                  color: "#FFF8E7",
                }}
              >
                {item.text}
              </span>
            </div>
          );
        })}
      </div>

      {/* Final logo small */}
      <div
        style={{
          position: "absolute",
          bottom: 200,
          width: "100%",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <FreshParkLogo entryFrame={0} size={0.6} glow={false} animated={false} />
      </div>

      {/* Final tagline */}
      {frame >= 100 && (
        <div
          style={{
            position: "absolute",
            bottom: 120,
            width: "100%",
            textAlign: "center",
            opacity: interpolate(frame, [100, 115], [0, 1], {
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span
            style={{
              fontFamily: "Georgia, serif",
              fontSize: 32,
              fontStyle: "italic",
              color: "#FFF8E7",
              letterSpacing: 2,
            }}
          >
            Eat well, simply.
          </span>
        </div>
      )}

      {/* Confetti rain */}
      <ConfettiRain
        startFrame={100}
        duration={50}
        colors={["#8BC34A", "#FF6B35", "#FFD700"]}
        density={50}
      />

      {/* Sparkles */}
      <Sparkles startFrame={110} duration={40} fullScreen={true} count={25} />

      {/* Final fade to green */}
      <AbsoluteFill
        style={{
          backgroundColor: "#2D5A27",
          opacity: interpolate(frame, [130, 150], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />
    </AbsoluteFill>
  );
};

export const Sequence5CTA: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={150}>
        <BigReveal />
      </Sequence>
      <Sequence from={150} durationInFrames={150}>
        <CTAFinal />
      </Sequence>
    </AbsoluteFill>
  );
};
