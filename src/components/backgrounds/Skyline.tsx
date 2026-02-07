import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { colors } from "../../styles/theme";

const Building: React.FC<{
  x: number;
  width: number;
  height: number;
  color: string;
  windowRows?: number;
}> = ({ x, width, height, color, windowRows = 4 }) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 200,
        left: x,
        width,
        height,
        backgroundColor: color,
        borderRadius: "8px 8px 0 0",
      }}
    >
      {Array.from({ length: windowRows }, (_, row) =>
        Array.from({ length: Math.floor(width / 30) }, (_, col) => (
          <div
            key={`${row}-${col}`}
            style={{
              position: "absolute",
              top: 20 + row * (height / (windowRows + 1)),
              left: 12 + col * 30,
              width: 14,
              height: 18,
              backgroundColor: "#FFF8E740",
              borderRadius: 2,
            }}
          />
        ))
      )}
    </div>
  );
};

export const SkylineCity: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });

  const buildingData = [
    { x: 50, width: 120, height: 350, color: "#1a1a2e" },
    { x: 190, width: 80, height: 280, color: "#16213e" },
    { x: 290, width: 150, height: 420, color: "#1a1a2e" },
    { x: 460, width: 100, height: 300, color: "#0f3460" },
    { x: 580, width: 130, height: 380, color: "#16213e" },
    { x: 730, width: 90, height: 260, color: "#1a1a2e" },
    { x: 840, width: 160, height: 450, color: "#0f3460" },
    { x: 1020, width: 110, height: 320, color: "#16213e" },
    { x: 1150, width: 140, height: 400, color: "#1a1a2e" },
    { x: 1310, width: 100, height: 290, color: "#0f3460" },
    { x: 1430, width: 130, height: 370, color: "#16213e" },
    { x: 1580, width: 160, height: 430, color: "#1a1a2e" },
    { x: 1760, width: 120, height: 340, color: "#0f3460" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: colors.gradients.sunset,
        opacity,
      }}
    >
      {/* Ground */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 200,
          backgroundColor: "#1a1a2e",
        }}
      />
      {buildingData.map((b, i) => (
        <Building key={i} {...b} />
      ))}
    </AbsoluteFill>
  );
};
