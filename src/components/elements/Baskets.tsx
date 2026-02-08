import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type BasketData = {
  name: string;
  color: string;
  price: string;
  subtitle: string;
  veggies: string[];
};

const baskets: BasketData[] = [
  {
    name: "FAMILY",
    color: "#8BC34A",
    price: "$45",
    subtitle: "4 people",
    veggies: ["🥕", "🥬", "🍅", "🥦", "🍎", "🥚", "🥩"],
  },
  {
    name: "SOLO",
    color: "#FF6B35",
    price: "$28",
    subtitle: "2 people",
    veggies: ["🥕", "🍅", "🥒", "🥚", "🥩"],
  },
  {
    name: "VEGGIE",
    color: "#4CAF50",
    price: "$35",
    subtitle: "100% plant-based",
    veggies: ["🥬", "🥦", "🌶️", "🥑"],
  },
];

const BasketCard: React.FC<{
  basket: BasketData;
  entryFrame: number;
  labelFrame: number;
  index: number;
}> = ({ basket, entryFrame, labelFrame, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - entryFrame;
  if (localFrame < 0) return null;

  const popScale = spring({ frame: localFrame, fps, config: { damping: 8, stiffness: 100 } });
  const float = Math.sin((frame + index * 20) * 0.06) * 8;

  // Label flip
  const labelLocalFrame = frame - labelFrame;
  const labelProgress = labelLocalFrame > 0
    ? interpolate(labelLocalFrame, [0, 20], [0, 1], { extrapolateRight: "clamp" })
    : 0;
  const labelFlip = interpolate(labelProgress, [0, 0.5, 1], [90, 90, 0]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${popScale}) translateY(${float}px)`,
      }}
    >
      {/* Basket */}
      <div
        style={{
          width: 220,
          height: 160,
          backgroundColor: basket.color,
          borderRadius: "0 0 40px 40px",
          border: `4px solid ${basket.color}`,
          position: "relative",
          boxShadow: `0 8px 25px ${basket.color}50`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          flexWrap: "wrap",
          padding: 20,
        }}
      >
        {/* Basket weave pattern */}
        <div
          style={{
            position: "absolute",
            inset: 4,
            borderRadius: "0 0 36px 36px",
            background: `repeating-linear-gradient(45deg, transparent, transparent 8px, ${basket.color}30 8px, ${basket.color}30 10px)`,
          }}
        />
        {/* Handle */}
        <div
          style={{
            position: "absolute",
            top: -30,
            left: "50%",
            transform: "translateX(-50%)",
            width: 100,
            height: 40,
            border: `5px solid ${basket.color}`,
            borderBottom: "none",
            borderRadius: "50px 50px 0 0",
          }}
        />
        {basket.veggies.map((v, i) => (
          <span key={i} style={{ fontSize: 32, zIndex: 1 }}>{v}</span>
        ))}
      </div>

      {/* Label (flip card) */}
      {labelProgress > 0 && (
        <div
          style={{
            marginTop: 16,
            backgroundColor: "#FFF8E7",
            borderRadius: 16,
            padding: "12px 24px",
            textAlign: "center",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            transform: `perspective(400px) rotateX(${labelFlip}deg)`,
            transformOrigin: "top center",
          }}
        >
          <div style={{ fontFamily: "system-ui", fontWeight: 800, fontSize: 22, color: basket.color }}>
            {basket.name}
          </div>
          <div style={{ fontFamily: "system-ui", fontSize: 14, color: "#666", marginTop: 2 }}>
            {basket.subtitle}
          </div>
          <div
            style={{
              fontFamily: "system-ui",
              fontWeight: 900,
              fontSize: 32,
              color: "#1E3A5F",
              marginTop: 4,
            }}
          >
            {basket.price}
          </div>
        </div>
      )}
    </div>
  );
};

export const BasketCarousel: React.FC<{
  basketEntryStart?: number;
  labelStart?: number;
}> = ({ basketEntryStart = 0, labelStart = 80 }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: 60,
        width: "100%",
        paddingTop: 80,
      }}
    >
      {baskets.map((basket, i) => (
        <BasketCard
          key={i}
          basket={basket}
          entryFrame={basketEntryStart + i * 20}
          labelFrame={labelStart + i * 20}
          index={i}
        />
      ))}
    </div>
  );
};
