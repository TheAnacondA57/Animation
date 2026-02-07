import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const AnimatedClock: React.FC<{
  entryFrame?: number;
  time?: string;
  spinStart?: number;
  spinEnd?: number;
  x?: number;
  y?: number;
  pulseColor?: string;
}> = ({
  entryFrame = 30,
  time = "18:45",
  spinStart = 60,
  spinEnd = 150,
  x = 960,
  y = 300,
  pulseColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - entryFrame;
  if (localFrame < 0) return null;

  const scale = spring({ frame: localFrame, fps, config: { damping: 10, stiffness: 100 } });

  const handRotation = interpolate(frame, [spinStart, spinEnd], [0, 720], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = pulseColor
    ? Math.sin(frame * 0.15) * 0.3 + 0.7
    : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale})`,
      }}
    >
      <svg width="200" height="200" viewBox="0 0 200 200">
        {/* Clock face */}
        <circle
          cx="100"
          cy="100"
          r="90"
          fill="#FFF8E7"
          stroke={pulseColor || "#1E3A5F"}
          strokeWidth="6"
          opacity={pulse}
        />
        {/* Hour marks */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i * 30 - 90) * (Math.PI / 180);
          const x1 = 100 + Math.cos(angle) * 72;
          const y1 = 100 + Math.sin(angle) * 72;
          const x2 = 100 + Math.cos(angle) * 82;
          const y2 = 100 + Math.sin(angle) * 82;
          return (
            <line
              key={i}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="#1E3A5F"
              strokeWidth={i % 3 === 0 ? 4 : 2}
              strokeLinecap="round"
            />
          );
        })}
        {/* Hour hand */}
        <line
          x1="100" y1="100" x2="100" y2="50"
          stroke="#1E3A5F"
          strokeWidth="6"
          strokeLinecap="round"
          transform={`rotate(${handRotation * 0.08 + 204}, 100, 100)`}
        />
        {/* Minute hand */}
        <line
          x1="100" y1="100" x2="100" y2="30"
          stroke="#FF6B35"
          strokeWidth="4"
          strokeLinecap="round"
          transform={`rotate(${handRotation + 270}, 100, 100)`}
        />
        {/* Center dot */}
        <circle cx="100" cy="100" r="6" fill="#FF6B35" />
      </svg>

      {/* Digital time */}
      {frame >= 60 && (
        <div
          style={{
            position: "absolute",
            bottom: -50,
            left: "50%",
            transform: "translateX(-50%)",
            fontFamily: "system-ui",
            fontSize: 36,
            fontWeight: 800,
            color: pulseColor || "#FFF8E7",
            textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
            opacity: interpolate(frame, [60, 80], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          {time}
        </div>
      )}
    </div>
  );
};
