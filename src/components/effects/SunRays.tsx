import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const SunRays: React.FC<{
  startFrame: number;
  duration?: number;
  color?: string;
}> = ({ startFrame, duration = 60, color = "#FFD700" }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  const opacity = interpolate(localFrame, [0, 40], [0, 0.5], {
    extrapolateRight: "clamp",
  });
  const pulse = Math.sin(localFrame * 0.08) * 0.1 + 0.9;
  const rotation = localFrame * 0.2;

  const rayCount = 12;

  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: -200,
          left: "50%",
          transform: `translateX(-50%) rotate(${rotation}deg)`,
          opacity: opacity * pulse,
        }}
      >
        {Array.from({ length: rayCount }, (_, i) => {
          const angle = (360 / rayCount) * i;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                width: 0,
                height: 0,
                borderLeft: "60px solid transparent",
                borderRight: "60px solid transparent",
                borderBottom: `800px solid ${color}`,
                transformOrigin: "50% 0%",
                transform: `rotate(${angle}deg)`,
                opacity: 0.3,
                filter: "blur(8px)",
              }}
            />
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
