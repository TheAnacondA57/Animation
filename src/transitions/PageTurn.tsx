import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";

export const PageTurn: React.FC<{
  startFrame: number;
  duration?: number;
  children: React.ReactNode;
}> = ({ startFrame, duration = 30, children }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) }
  );

  return (
    <AbsoluteFill
      style={{
        transformOrigin: "left center",
        transform: `perspective(1500px) rotateY(${interpolate(progress, [0, 1], [-90, 0])}deg)`,
        opacity: interpolate(progress, [0, 0.3, 1], [0, 1, 1]),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
