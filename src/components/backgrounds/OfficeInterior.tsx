import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";

export const OfficeInterior: React.FC<{
  entryFrame?: number;
}> = ({ entryFrame = 0 }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - entryFrame;

  const slideIn = interpolate(localFrame, [0, 40], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const opacity = interpolate(localFrame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const desks = [
    { x: 200, y: 520 },
    { x: 760, y: 520 },
    { x: 1320, y: 520 },
  ];

  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${slideIn}%)`,
        opacity,
      }}
    >
      {/* Cream walls */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, #FFF8E7 0%, #F5ECD7 60%, #E8DCC8 100%)",
        }}
      />

      {/* Floor */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 280,
          background: "linear-gradient(180deg, #D4A574 0%, #C49A6C 100%)",
        }}
      >
        {/* Floor planks */}
        {[0, 240, 480, 720, 960, 1200, 1440, 1680].map((x, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: 0,
              width: 1,
              height: "100%",
              backgroundColor: "#B8895C30",
            }}
          />
        ))}
      </div>

      {/* Large window */}
      <div
        style={{
          position: "absolute",
          left: 760,
          top: 60,
          width: 400,
          height: 350,
          backgroundColor: "#87CEEB",
          border: "12px solid #8B7355",
          borderRadius: 4,
        }}
      >
        {/* Window panes */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            width: 6,
            height: "100%",
            backgroundColor: "#8B7355",
            transform: "translateX(-50%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            width: "100%",
            height: 6,
            backgroundColor: "#8B7355",
            transform: "translateY(-50%)",
          }}
        />
        {/* Sky gradient */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, #87CEEB 0%, #B8E6FF 60%, #90EE90 90%)",
          }}
        />
        {/* Sun */}
        <div
          style={{
            position: "absolute",
            right: 30,
            top: 20,
            width: 50,
            height: 50,
            borderRadius: "50%",
            backgroundColor: "#FFD700",
            boxShadow: "0 0 30px #FFD70080",
          }}
        />
      </div>

      {/* Wall decoration - clock */}
      <div
        style={{
          position: "absolute",
          left: 350,
          top: 120,
          width: 70,
          height: 70,
          borderRadius: "50%",
          border: "4px solid #8B7355",
          backgroundColor: "#FFF",
        }}
      />

      {/* Wall decoration - plant poster */}
      <div
        style={{
          position: "absolute",
          right: 200,
          top: 100,
          width: 120,
          height: 160,
          backgroundColor: "#E8F5E9",
          border: "3px solid #A5D6A7",
          borderRadius: 4,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 50,
        }}
      >
        🌿
      </div>

      {/* Desks with monitors and planter boxes */}
      {desks.map((desk, i) => (
        <div key={i} style={{ position: "absolute", left: desk.x, top: desk.y }}>
          {/* Desk surface */}
          <div
            style={{
              width: 380,
              height: 20,
              backgroundColor: "#A0522D",
              borderRadius: "4px 4px 0 0",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            }}
          />
          {/* Desk front panel */}
          <div
            style={{
              width: 380,
              height: 140,
              backgroundColor: "#8B4513",
              borderRadius: "0 0 4px 4px",
            }}
          >
            {/* Wood grain */}
            <div
              style={{
                width: "100%",
                height: "100%",
                background:
                  "repeating-linear-gradient(0deg, transparent, transparent 12px, #00000008 12px, #00000008 14px)",
                borderRadius: "0 0 4px 4px",
              }}
            />
          </div>
          {/* Desk legs */}
          <div
            style={{
              position: "absolute",
              left: 15,
              top: 160,
              width: 12,
              height: 100,
              backgroundColor: "#6B3410",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 15,
              top: 160,
              width: 12,
              height: 100,
              backgroundColor: "#6B3410",
            }}
          />

          {/* Monitor */}
          <div
            style={{
              position: "absolute",
              left: 130,
              top: -160,
              width: 160,
              height: 110,
              backgroundColor: "#333",
              borderRadius: 6,
              border: "3px solid #555",
            }}
          >
            {/* Screen */}
            <div
              style={{
                margin: 6,
                width: 144,
                height: 90,
                backgroundColor: "#4A90D9",
                borderRadius: 2,
              }}
            />
          </div>
          {/* Monitor stand */}
          <div
            style={{
              position: "absolute",
              left: 195,
              top: -50,
              width: 30,
              height: 50,
              backgroundColor: "#555",
            }}
          />
          {/* Monitor base */}
          <div
            style={{
              position: "absolute",
              left: 175,
              top: -5,
              width: 70,
              height: 8,
              backgroundColor: "#555",
              borderRadius: 4,
            }}
          />

          {/* Planter box */}
          <div
            style={{
              position: "absolute",
              left: 10,
              top: -50,
              width: 100,
              height: 50,
              backgroundColor: "#D2691E",
              borderRadius: "4px 4px 0 0",
              border: "2px solid #A0522D",
            }}
          >
            {/* Soil */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                width: "100%",
                height: 20,
                backgroundColor: "#3E2723",
                borderRadius: "0 0 2px 2px",
              }}
            />
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
