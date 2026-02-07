import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";

export const SlideTransition: React.FC<{
  startFrame: number;
  duration?: number;
  direction?: "left" | "right" | "diagonal";
  children: React.ReactNode;
}> = ({ startFrame, duration = 40, direction = "diagonal", children }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) }
  );

  const translateX =
    direction === "left"
      ? interpolate(progress, [0, 1], [100, 0])
      : direction === "right"
        ? interpolate(progress, [0, 1], [-100, 0])
        : interpolate(progress, [0, 1], [100, 0]);

  const translateY = direction === "diagonal" ? interpolate(progress, [0, 1], [50, 0]) : 0;

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${translateX}%, ${translateY}%)`,
        opacity: progress,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
