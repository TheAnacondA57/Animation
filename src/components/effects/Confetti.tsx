import { AbsoluteFill, interpolate, useCurrentFrame, random } from "remotion";

type ConfettiPiece = {
  x: number;
  y: number;
  rotation: number;
  color: string;
  size: number;
  speedX: number;
  speedY: number;
  rotationSpeed: number;
  shape: "rect" | "circle";
};

const generatePieces = (
  count: number,
  colors: string[],
  seed: string
): ConfettiPiece[] => {
  return Array.from({ length: count }, (_, i) => ({
    x: random(`${seed}-x-${i}`) * 1920,
    y: random(`${seed}-y-${i}`) * -200 - 100,
    rotation: random(`${seed}-r-${i}`) * 360,
    color: colors[Math.floor(random(`${seed}-c-${i}`) * colors.length)],
    size: 6 + random(`${seed}-s-${i}`) * 10,
    speedX: (random(`${seed}-sx-${i}`) - 0.5) * 8,
    speedY: 3 + random(`${seed}-sy-${i}`) * 6,
    rotationSpeed: (random(`${seed}-rs-${i}`) - 0.5) * 15,
    shape: random(`${seed}-sh-${i}`) > 0.5 ? "rect" : "circle",
  }));
};

export const ConfettiBurst: React.FC<{
  startFrame: number;
  duration?: number;
  colors?: string[];
  density?: number;
}> = ({
  startFrame,
  duration = 60,
  colors = ["#8BC34A", "#FF6B35", "#FFD700", "#4CAF50"],
  density = 80,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame > duration) return null;

  const pieces = generatePieces(density, colors, "confetti-burst");
  const progress = localFrame / duration;

  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {pieces.map((piece, i) => {
        const burstProgress = Math.min(localFrame / 15, 1);
        const x = 960 + (piece.x - 960) * burstProgress + piece.speedX * localFrame;
        const y =
          540 +
          (piece.y - 540) * burstProgress +
          piece.speedY * localFrame +
          0.15 * localFrame * localFrame;
        const rotation = piece.rotation + piece.rotationSpeed * localFrame;
        const opacity = interpolate(progress, [0, 0.7, 1], [1, 1, 0]);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: piece.size,
              height: piece.shape === "rect" ? piece.size * 0.6 : piece.size,
              backgroundColor: piece.color,
              borderRadius: piece.shape === "circle" ? "50%" : 2,
              transform: `rotate(${rotation}deg)`,
              opacity,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

export const ConfettiRain: React.FC<{
  startFrame: number;
  duration?: number;
  colors?: string[];
  density?: number;
}> = ({
  startFrame,
  duration = 60,
  colors = ["#8BC34A", "#FF6B35", "#FFD700"],
  density = 50,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame > duration) return null;

  const pieces = generatePieces(density, colors, "confetti-rain");

  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {pieces.map((piece, i) => {
        const x = piece.x + Math.sin(localFrame * 0.05 + i) * 30;
        const y = -50 + piece.speedY * localFrame * 1.5;
        const rotation = piece.rotation + piece.rotationSpeed * localFrame;
        const opacity = interpolate(localFrame, [0, 10, duration - 10, duration], [0, 1, 1, 0]);

        if (y > 1150) return null;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: piece.size,
              height: piece.shape === "rect" ? piece.size * 0.6 : piece.size,
              backgroundColor: piece.color,
              borderRadius: piece.shape === "circle" ? "50%" : 2,
              transform: `rotate(${rotation}deg)`,
              opacity,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
