import {
  AbsoluteFill,
  interpolate,
  spring,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";

// Scene 1.1: Evening Stress (frames 0-150)
const EveningStress: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // City silhouette buildings
  const buildings = [
    { x: 0, w: 140, h: 180 },
    { x: 130, w: 100, h: 250 },
    { x: 220, w: 160, h: 200 },
    { x: 370, w: 120, h: 320 },
    { x: 480, w: 180, h: 260 },
    { x: 650, w: 100, h: 190 },
    { x: 740, w: 150, h: 350 },
    { x: 880, w: 130, h: 220 },
    { x: 1000, w: 170, h: 290 },
    { x: 1160, w: 110, h: 240 },
    { x: 1260, w: 160, h: 310 },
    { x: 1410, w: 120, h: 200 },
    { x: 1520, w: 140, h: 270 },
    { x: 1650, w: 180, h: 330 },
    { x: 1820, w: 120, h: 210 },
  ];

  // Big time entry
  const timeScale = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: { damping: 8, stiffness: 80 },
  });

  // Clock icon (CSS, not emoji) - fade in
  const clockOpacity = frame >= 35
    ? interpolate(frame, [35, 50], [0, 1], { extrapolateRight: "clamp" })
    : 0;
  const clockBob = frame >= 35 ? Math.sin(frame * 0.12) * 4 : 0;

  // Typewriter
  const line1 = "Still at the office...";
  const line1Chars = frame >= 55
    ? Math.min(Math.floor((frame - 55) * 1.2), line1.length)
    : 0;

  // Tired face (CSS, not emoji)
  const tiredOpacity = frame >= 80
    ? interpolate(frame, [80, 95], [0, 1], { extrapolateRight: "clamp" })
    : 0;
  const tiredY = frame >= 80
    ? interpolate(frame, [80, 95], [20, 0], { extrapolateRight: "clamp" })
    : 20;

  // Question slide up
  const questionProgress = frame >= 105
    ? interpolate(frame, [105, 135], [0, 1], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.back(1.2)),
    })
    : 0;

  // Background darken over time
  const bgDarken = interpolate(frame, [0, 150], [0, 0.15], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Sunset gradient background */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, #FF8C42 0%, #E85D3A 30%, #6B2D5C 70%, #1E1E3F 100%)",
        }}
      />
      <AbsoluteFill style={{ backgroundColor: `rgba(0,0,0,${bgDarken})` }} />

      {/* City silhouette */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 400,
          opacity: interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        {buildings.map((b, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              bottom: 0,
              left: b.x,
              width: b.w,
              height: b.h,
              backgroundColor: "#0a0a1a",
              borderRadius: "4px 4px 0 0",
              opacity: 0.8,
            }}
          >
            {Array.from({ length: Math.floor(b.h / 40) }, (_, row) =>
              Array.from({ length: Math.floor(b.w / 28) }, (_, col) => (
                <div
                  key={`${row}-${col}`}
                  style={{
                    position: "absolute",
                    top: 15 + row * 35,
                    left: 8 + col * 28,
                    width: 12,
                    height: 16,
                    backgroundColor: Math.random() > 0.4 ? "#FFD70040" : "#FFD70015",
                    borderRadius: 1,
                  }}
                />
              ))
            )}
          </div>
        ))}
      </div>

      {/* Big "6:45 PM" */}
      <div
        style={{
          position: "absolute",
          top: 140,
          width: "100%",
          textAlign: "center",
          transform: `scale(${timeScale})`,
        }}
      >
        <span
          style={{
            fontFamily: "system-ui",
            fontSize: 140,
            fontWeight: 900,
            color: "#FFF",
            textShadow: "0 6px 30px rgba(0,0,0,0.4)",
            letterSpacing: -4,
          }}
        >
          6:45 PM
        </span>
      </div>

      {/* CSS Clock icon (no emoji) */}
      <div
        style={{
          position: "absolute",
          top: 85,
          right: 310,
          opacity: clockOpacity,
          transform: `translateY(${clockBob}px)`,
        }}
      >
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill="#FFF8E7" stroke="#1E3A5F" strokeWidth="4" />
          {/* Hour marks */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
            const rad = (deg - 90) * Math.PI / 180;
            return (
              <line
                key={i}
                x1={40 + Math.cos(rad) * 28}
                y1={40 + Math.sin(rad) * 28}
                x2={40 + Math.cos(rad) * 32}
                y2={40 + Math.sin(rad) * 32}
                stroke="#1E3A5F"
                strokeWidth={deg % 90 === 0 ? 3 : 1.5}
                strokeLinecap="round"
              />
            );
          })}
          {/* Hour hand (~6:45) */}
          <line x1="40" y1="40" x2="40" y2="18" stroke="#1E3A5F" strokeWidth="4" strokeLinecap="round" transform="rotate(202.5, 40, 40)" />
          {/* Minute hand */}
          <line x1="40" y1="40" x2="40" y2="12" stroke="#FF6B35" strokeWidth="3" strokeLinecap="round" transform="rotate(270, 40, 40)" />
          <circle cx="40" cy="40" r="3" fill="#FF6B35" />
        </svg>
      </div>

      {/* Typewriter */}
      {line1Chars > 0 && (
        <div
          style={{
            position: "absolute",
            top: 330,
            width: "100%",
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: "Georgia, serif",
              fontSize: 40,
              fontStyle: "italic",
              color: "#FFF8E7",
              textShadow: "2px 2px 8px rgba(0,0,0,0.5)",
            }}
          >
            {line1.substring(0, line1Chars)}
            {line1Chars < line1.length && (
              <span style={{ opacity: Math.sin(frame * 0.5) > 0 ? 1 : 0 }}>|</span>
            )}
          </span>
        </div>
      )}

      {/* Tired face (SVG, not emoji) */}
      <div
        style={{
          position: "absolute",
          top: 400,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          opacity: tiredOpacity,
          transform: `translateY(${tiredY}px)`,
        }}
      >
        <svg width="90" height="90" viewBox="0 0 90 90">
          <circle cx="45" cy="45" r="42" fill="#FFD93D" stroke="#E8B800" strokeWidth="3" />
          {/* Tired droopy eyes */}
          <ellipse cx="30" cy="38" rx="6" ry="4" fill="#333" />
          <ellipse cx="60" cy="38" rx="6" ry="4" fill="#333" />
          {/* Eyebrows drooping */}
          <path d="M20 30 Q30 26 38 32" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M52 32 Q60 26 70 30" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Flat tired mouth */}
          <path d="M30 60 L60 60" stroke="#333" strokeWidth="3" strokeLinecap="round" />
          {/* Sweat drop */}
          <path d="M72 28 Q74 22 76 28 Q74 32 72 28Z" fill="#87CEEB" />
        </svg>
      </div>

      {/* "So what's for dinner tonight?" */}
      {questionProgress > 0 && (
        <div
          style={{
            position: "absolute",
            bottom: 80,
            width: "100%",
            textAlign: "center",
            transform: `translateY(${interpolate(questionProgress, [0, 1], [60, 0])}px)`,
            opacity: questionProgress,
          }}
        >
          <span
            style={{
              fontFamily: "system-ui",
              fontSize: 50,
              fontWeight: 800,
              color: "#FFD700",
              textShadow: "3px 3px 0px rgba(0,0,0,0.3)",
            }}
          >
            So what's for dinner tonight?
          </span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Scene 1.2: The Dilemma (frames 0-270)
const TheDilemma: React.FC = () => {
  const frame = useCurrentFrame();

  const options = [
    { emoji: "🍔", label: "Fast food", entryFrame: 30, crossFrame: 100 },
    { emoji: "🍕", label: "Frozen pizza", entryFrame: 50, crossFrame: 120 },
    { emoji: "🥡", label: "Uber Eats... again", entryFrame: 70, crossFrame: 140 },
  ];

  // "There's a better way." reveal
  const revealProgress = frame >= 200
    ? interpolate(frame, [200, 235], [0, 1], {
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    })
    : 0;

  // Final fade out
  const fadeOut = interpolate(frame, [255, 270], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Frustrated face entry
  const frustratedOpacity = frame >= 150 && frame < 200
    ? interpolate(frame, [150, 165], [0, 1], { extrapolateRight: "clamp" })
    : 0;
  const frustratedY = frame >= 150
    ? interpolate(frame, [150, 165], [30, 0], { extrapolateRight: "clamp" })
    : 30;

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <AbsoluteFill
        style={{ background: "linear-gradient(180deg, #1E1E3F 0%, #2C2C4A 100%)" }}
      />
      <AbsoluteFill
        style={{ background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)" }}
      />

      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 80,
          width: "100%",
          textAlign: "center",
          opacity: interpolate(frame, [5, 25], [0, 1], { extrapolateRight: "clamp" }),
          transform: `translateY(${interpolate(frame, [5, 25], [30, 0], { extrapolateRight: "clamp" })}px)`,
        }}
      >
        <span
          style={{
            fontFamily: "system-ui",
            fontSize: 56,
            fontWeight: 900,
            color: "#FFF",
            textShadow: "0 4px 20px rgba(0,0,0,0.3)",
          }}
        >
          What's for dinner tonight?
        </span>
      </div>

      {/* Food options */}
      <div
        style={{
          position: "absolute",
          top: 260,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          gap: 80,
        }}
      >
        {options.map((opt, i) => {
          const entryProgress = frame >= opt.entryFrame
            ? interpolate(frame, [opt.entryFrame, opt.entryFrame + 15], [0, 1], {
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.back(1.5)),
            })
            : 0;

          const isCrossed = frame >= opt.crossFrame;
          const crossProgress = isCrossed
            ? interpolate(frame, [opt.crossFrame, opt.crossFrame + 12], [0, 1], {
              extrapolateRight: "clamp",
            })
            : 0;

          const shake = isCrossed && frame < opt.crossFrame + 18
            ? Math.sin((frame - opt.crossFrame) * 2.5) * 8
            : 0;

          return (
            <div
              key={i}
              style={{
                opacity: entryProgress,
                transform: `translateY(${interpolate(entryProgress, [0, 1], [40, 0])}px) translateX(${shake}px)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 200,
                  height: 200,
                  borderRadius: 24,
                  backgroundColor: isCrossed ? "#FFFFFF15" : "#FFFFFF20",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  border: `3px solid ${isCrossed ? "#FF444460" : "#FFFFFF30"}`,
                }}
              >
                <span style={{ fontSize: 90, opacity: isCrossed ? 0.4 : 1 }}>
                  {opt.emoji}
                </span>

                {crossProgress > 0 && (
                  <svg
                    style={{
                      position: "absolute",
                      inset: 20,
                      width: "calc(100% - 40px)",
                      height: "calc(100% - 40px)",
                    }}
                    viewBox="0 0 100 100"
                  >
                    <line x1="10" y1="10" x2={10 + 80 * crossProgress} y2={10 + 80 * crossProgress} stroke="#FF4444" strokeWidth="8" strokeLinecap="round" />
                    <line x1="90" y1="10" x2={90 - 80 * crossProgress} y2={10 + 80 * crossProgress} stroke="#FF4444" strokeWidth="8" strokeLinecap="round" />
                  </svg>
                )}
              </div>

              <span
                style={{
                  fontFamily: "system-ui",
                  fontSize: 22,
                  fontWeight: 600,
                  color: isCrossed ? "#FFFFFF50" : "#FFFFFF",
                  textDecoration: isCrossed ? "line-through" : "none",
                  textDecorationColor: "#FF4444",
                  textDecorationThickness: 3,
                }}
              >
                {opt.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Frustrated face (SVG, not emoji) */}
      {frame >= 150 && frame < 200 && (
        <div
          style={{
            position: "absolute",
            bottom: 160,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: frustratedOpacity,
            transform: `translateY(${frustratedY}px)`,
          }}
        >
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="37" fill="#FFD93D" stroke="#E8B800" strokeWidth="3" />
            {/* Angry eyebrows */}
            <path d="M18 26 L32 32" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M48 32 L62 26" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" />
            {/* Squint eyes */}
            <path d="M24 38 Q30 34 36 38" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M44 38 Q50 34 56 38" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Wavy frustrated mouth */}
            <path d="M26 54 Q33 48 40 54 Q47 60 54 54" stroke="#333" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </svg>
          <div
            style={{
              fontFamily: "system-ui",
              fontSize: 32,
              fontWeight: 700,
              color: "#FF6B35",
              marginTop: 8,
            }}
          >
            Sick of junk food!
          </div>
        </div>
      )}

      {/* "There's a better way." */}
      {revealProgress > 0 && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: `rgba(45, 90, 39, ${revealProgress * 0.95})`,
          }}
        >
          <div
            style={{
              transform: `scale(${interpolate(revealProgress, [0, 1], [0.7, 1])})`,
              opacity: revealProgress,
              textAlign: "center",
            }}
          >
            <span
              style={{
                fontFamily: "system-ui",
                fontSize: 80,
                fontWeight: 900,
                color: "#FFF",
              }}
            >
              There's a{" "}
              <span style={{ color: "#8BC34A" }}>better way</span>.
            </span>
            {/* Leaf SVG instead of emoji */}
            <div style={{ marginTop: 20, display: "flex", justifyContent: "center" }}>
              <svg width="50" height="50" viewBox="0 0 50 50">
                <path d="M25 45 C25 45 5 30 5 15 Q5 5 15 5 Q25 5 25 15 Q25 5 35 5 Q45 5 45 15 C45 30 25 45 25 45Z" fill="#8BC34A" />
                <path d="M25 15 L25 40" stroke="#2D5A27" strokeWidth="2" fill="none" />
                <path d="M25 22 L18 18" stroke="#2D5A27" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                <path d="M25 28 L32 24" stroke="#2D5A27" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const Sequence1Hook: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={150}>
        <EveningStress />
      </Sequence>

      <Sequence from={150} durationInFrames={270}>
        <TheDilemma />
      </Sequence>
    </AbsoluteFill>
  );
};
