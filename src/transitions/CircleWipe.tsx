import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const CircleWipe: React.FC<{
  startFrame: number;
  duration?: number;
  color?: string;
}> = ({ startFrame, duration = 30, color = "#1E3A5F" }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (progress <= 0) return null;

  const radius = progress * 150;

  return (
    <AbsoluteFill
      style={{
        background: color,
        clipPath: `circle(${radius}% at 50% 50%)`,
      }}
    />
  );
};
