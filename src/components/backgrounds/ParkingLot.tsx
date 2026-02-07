import { AbsoluteFill } from "remotion";

const Car: React.FC<{ x: number; y: number; color: string }> = ({ x, y, color }) => (
  <div style={{ position: "absolute", left: x, top: y }}>
    {/* Car body */}
    <div
      style={{
        width: 120,
        height: 45,
        backgroundColor: color,
        borderRadius: "8px 8px 4px 4px",
        position: "relative",
      }}
    >
      {/* Roof */}
      <div
        style={{
          position: "absolute",
          top: -25,
          left: 20,
          width: 75,
          height: 28,
          backgroundColor: color,
          borderRadius: "12px 12px 0 0",
          filter: "brightness(0.9)",
        }}
      />
      {/* Windows */}
      <div
        style={{
          position: "absolute",
          top: -22,
          left: 26,
          width: 28,
          height: 20,
          backgroundColor: "#87CEEB80",
          borderRadius: "8px 4px 0 0",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -22,
          left: 58,
          width: 30,
          height: 20,
          backgroundColor: "#87CEEB80",
          borderRadius: "4px 8px 0 0",
        }}
      />
      {/* Wheels */}
      <div
        style={{
          position: "absolute",
          bottom: -8,
          left: 15,
          width: 20,
          height: 20,
          backgroundColor: "#333",
          borderRadius: "50%",
          border: "3px solid #666",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -8,
          right: 15,
          width: 20,
          height: 20,
          backgroundColor: "#333",
          borderRadius: "50%",
          border: "3px solid #666",
        }}
      />
    </div>
  </div>
);

export const ParkingLot: React.FC = () => {
  const carColors = ["#3498DB", "#E74C3C", "#9B59B6", "#1ABC9C", "#F39C12"];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #2C3E50 0%, #34495E 40%, #5D6D7E 100%)",
      }}
    >
      {/* Parking surface */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 500,
          backgroundColor: "#4a4a4a",
        }}
      >
        {/* Parking lines */}
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              bottom: 0,
              left: 150 + i * 210,
              width: 4,
              height: 180,
              backgroundColor: "#ffffff60",
            }}
          />
        ))}
      </div>

      {/* Cars */}
      <Car x={200} y={650} color={carColors[0]} />
      <Car x={420} y={655} color={carColors[1]} />
      <Car x={1200} y={648} color={carColors[2]} />
      <Car x={1420} y={652} color={carColors[3]} />
      <Car x={1640} y={650} color={carColors[4]} />

      {/* Lamp posts */}
      {[400, 960, 1500].map((x, i) => (
        <div key={i} style={{ position: "absolute", left: x, bottom: 480 }}>
          <div
            style={{
              width: 6,
              height: 200,
              backgroundColor: "#777",
              borderRadius: 3,
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -10,
              left: -12,
              width: 30,
              height: 20,
              backgroundColor: "#FFD70090",
              borderRadius: "50%",
              filter: "blur(15px)",
              boxShadow: "0 0 40px #FFD70060",
            }}
          />
        </div>
      ))}
    </AbsoluteFill>
  );
};
