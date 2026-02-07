import { AbsoluteFill, useCurrentFrame, random } from "remotion";

export const FloatingParticles: React.FC<{
  count?: number;
  colors?: string[];
  speed?: number;
}> = ({ count = 15, colors = ["#8BC34A40", "#FF6B3530", "#FFD70030"], speed = 1 }) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: count }, (_, i) => {
        const baseX = random(`p-x-${i}`) * 1920;
        const baseY = random(`p-y-${i}`) * 1080;
        const size = 20 + random(`p-s-${i}`) * 60;
        const color = colors[Math.floor(random(`p-c-${i}`) * colors.length)];
        const offsetX = Math.sin(frame * 0.02 * speed + i * 1.5) * 40;
        const offsetY = Math.cos(frame * 0.015 * speed + i * 2) * 30;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: baseX + offsetX,
              top: baseY + offsetY,
              width: size,
              height: size,
              borderRadius: "50%",
              backgroundColor: color,
              filter: "blur(10px)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
