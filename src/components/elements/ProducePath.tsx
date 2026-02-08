import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const PATH_D = "M 960 200 C 960 350 700 400 700 500 C 700 600 960 650 960 750";

function getPointOnPath(t: number): { x: number; y: number } {
  // Cubic bezier evaluation for path: (960,200) -> (960,350) -> (700,400) -> (700,500)
  // then (700,500) -> (700,600) -> (960,650) -> (960,750)
  if (t <= 0.5) {
    const s = t * 2;
    const x =
      (1 - s) ** 3 * 960 +
      3 * (1 - s) ** 2 * s * 960 +
      3 * (1 - s) * s ** 2 * 700 +
      s ** 3 * 700;
    const y =
      (1 - s) ** 3 * 200 +
      3 * (1 - s) ** 2 * s * 350 +
      3 * (1 - s) * s ** 2 * 400 +
      s ** 3 * 500;
    return { x, y };
  }
  const s = (t - 0.5) * 2;
  const x =
    (1 - s) ** 3 * 700 +
    3 * (1 - s) ** 2 * s * 700 +
    3 * (1 - s) * s ** 2 * 960 +
    s ** 3 * 960;
  const y =
    (1 - s) ** 3 * 500 +
    3 * (1 - s) ** 2 * s * 600 +
    3 * (1 - s) * s ** 2 * 650 +
    s ** 3 * 750;
  return { x, y };
}

const produceItems = [
  { emoji: "🍅", delay: 0 },
  { emoji: "🥬", delay: 8 },
  { emoji: "🍓", delay: 16 },
  { emoji: "🌿", delay: 24 },
];

export const ProducePath: React.FC<{
  drawStartFrame: number;
  produceStartFrame: number;
  duration?: number;
}> = ({ drawStartFrame, produceStartFrame, duration = 50 }) => {
  const frame = useCurrentFrame();
  const drawLocal = frame - drawStartFrame;
  const produceLocal = frame - produceStartFrame;

  // Dash offset for drawing the path
  const pathLength = 900;
  const dashOffset = interpolate(drawLocal, [0, 30], [pathLength, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (drawLocal < 0) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Dotted path */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0 }}
      >
        <path
          d={PATH_D}
          fill="none"
          stroke="#8BC34A"
          strokeWidth="4"
          strokeDasharray="12 8"
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
      </svg>

      {/* Produce items traveling along path */}
      {produceItems.map((item, i) => {
        const itemLocal = produceLocal - item.delay;
        if (itemLocal < 0) return null;

        const t = interpolate(itemLocal, [0, duration], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const point = getPointOnPath(t);
        const itemOpacity = interpolate(t, [0, 0.05, 0.9, 1], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const wobble = Math.sin(frame * 0.3 + i * 2) * 8;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: point.x + wobble,
              top: point.y,
              transform: "translate(-50%, -50%)",
              fontSize: 28,
              opacity: itemOpacity,
              filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))",
            }}
          >
            {item.emoji}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
