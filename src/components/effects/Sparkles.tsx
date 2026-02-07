import { AbsoluteFill, interpolate, useCurrentFrame, random } from "remotion";

export const Sparkles: React.FC<{
  startFrame: number;
  duration?: number;
  count?: number;
  colors?: string[];
  fullScreen?: boolean;
}> = ({
  startFrame,
  duration = 60,
  count = 20,
  colors = ["#FFD700", "#FFF8E7", "#8BC34A"],
  fullScreen = false,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame > duration) return null;

  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {Array.from({ length: count }, (_, i) => {
        const x = random(`sparkle-x-${i}`) * (fullScreen ? 1920 : 1320) + (fullScreen ? 0 : 300);
        const y = random(`sparkle-y-${i}`) * (fullScreen ? 1080 : 500) + (fullScreen ? 0 : 200);
        const size = 4 + random(`sparkle-s-${i}`) * 12;
        const delay = random(`sparkle-d-${i}`) * 30;
        const color = colors[Math.floor(random(`sparkle-c-${i}`) * colors.length)];
        const phase = localFrame - delay;

        if (phase < 0) return null;

        const twinkle = Math.sin(phase * 0.3 + i * 2) * 0.5 + 0.5;
        const scale = interpolate(
          phase % 40,
          [0, 10, 20, 30, 40],
          [0, 1.2, 0.8, 1, 0]
        );

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: size,
              opacity: twinkle * scale,
              filter: `blur(0.5px)`,
            }}
          >
            {/* Four-pointed star */}
            <div
              style={{
                position: "absolute",
                width: "100%",
                height: 2,
                top: "50%",
                backgroundColor: color,
                borderRadius: 1,
                transform: "translateY(-50%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                width: 2,
                height: "100%",
                left: "50%",
                backgroundColor: color,
                borderRadius: 1,
                transform: "translateX(-50%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                width: "70%",
                height: 2,
                top: "50%",
                left: "15%",
                backgroundColor: color,
                borderRadius: 1,
                transform: "translateY(-50%) rotate(45deg)",
              }}
            />
            <div
              style={{
                position: "absolute",
                width: "70%",
                height: 2,
                top: "50%",
                left: "15%",
                backgroundColor: color,
                borderRadius: 1,
                transform: "translateY(-50%) rotate(-45deg)",
              }}
            />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
