import { interpolate, useCurrentFrame, Easing } from "remotion";
import { FriendlyVendor } from "../characters/Vendor";

export const FreshParkStand: React.FC<{
  entryFrame?: number;
  x?: number;
  y?: number;
}> = ({ entryFrame = 0, x = 960, y = 550 }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - entryFrame;

  if (localFrame < 0) return null;

  const scale = interpolate(localFrame, [0, 60], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.elastic(1.5),
  });
  const rotation = interpolate(localFrame, [0, 60], [-15, 0], {
    extrapolateRight: "clamp",
  });

  const veggies = [
    { emoji: "🥕", delay: 30 },
    { emoji: "🥬", delay: 36 },
    { emoji: "🍅", delay: 42 },
    { emoji: "🥦", delay: 48 },
    { emoji: "🧅", delay: 54 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) scale(${scale}) rotate(${rotation}deg)`,
        transformOrigin: "center bottom",
      }}
    >
      {/* Canopy */}
      <div
        style={{
          width: 400,
          height: 60,
          background: "repeating-linear-gradient(90deg, #2D5A27 0px, #2D5A27 40px, #FFF8E7 40px, #FFF8E7 80px)",
          borderRadius: "12px 12px 0 0",
          position: "relative",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        }}
      >
        {/* Scalloped edge */}
        <div
          style={{
            position: "absolute",
            bottom: -10,
            left: 0,
            width: "100%",
            height: 15,
            background: "radial-gradient(circle 10px at 20px 0px, transparent 10px, #2D5A27 10px) repeat-x",
            backgroundSize: "40px 15px",
          }}
        />
      </div>

      {/* Counter */}
      <div
        style={{
          width: 380,
          height: 100,
          marginLeft: 10,
          backgroundColor: "#8B6914",
          borderRadius: "0 0 8px 8px",
          position: "relative",
          boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        {/* Wood grain */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "repeating-linear-gradient(0deg, transparent, transparent 8px, #00000010 8px, #00000010 10px)",
            borderRadius: "0 0 8px 8px",
          }}
        />
        {/* Vegetable display */}
        {veggies.map((v, i) => {
          const vegScale = interpolate(
            localFrame - v.delay,
            [0, 15],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          return (
            <div
              key={i}
              style={{
                fontSize: 40,
                transform: `scale(${vegScale})`,
                zIndex: 1,
              }}
            >
              {v.emoji}
            </div>
          );
        })}
      </div>

      {/* Vendor */}
      <FriendlyVendor x={300} y={-40} waving={localFrame > 60} />

      {/* FreshPark sign */}
      <div
        style={{
          position: "absolute",
          top: -50,
          left: "50%",
          transform: "translateX(-50%)",
          backgroundColor: "#FFF8E7",
          padding: "8px 24px",
          borderRadius: 20,
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        }}
      >
        <span
          style={{
            fontFamily: "system-ui",
            fontWeight: 900,
            fontSize: 28,
            color: "#2D5A27",
          }}
        >
          FRESH
        </span>
        <span
          style={{
            fontFamily: "system-ui",
            fontWeight: 900,
            fontSize: 28,
            color: "#FF6B35",
          }}
        >
          PARK
        </span>
      </div>
    </div>
  );
};
