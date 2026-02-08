import { interpolate, useCurrentFrame, Easing } from "remotion";

type PlantType = "tomato" | "strawberry" | "herbs";

const plantConfigs: Record<
  PlantType,
  { stemColor: string; leafColor: string; fruitColor: string; fruitShape: "circle" | "drop" | "none"; fruitSize: number }
> = {
  tomato: {
    stemColor: "#2E7D32",
    leafColor: "#4CAF50",
    fruitColor: "#E53935",
    fruitShape: "circle",
    fruitSize: 10,
  },
  strawberry: {
    stemColor: "#388E3C",
    leafColor: "#66BB6A",
    fruitColor: "#D32F2F",
    fruitShape: "drop",
    fruitSize: 9,
  },
  herbs: {
    stemColor: "#33691E",
    leafColor: "#7CB342",
    fruitColor: "transparent",
    fruitShape: "none",
    fruitSize: 0,
  },
};

export const OfficePlant: React.FC<{
  type: PlantType;
  growStartFrame: number;
  x: number;
  y: number;
}> = ({ type, growStartFrame, x, y }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - growStartFrame;
  const config = plantConfigs[type];

  if (localFrame < 0) return null;

  const growth = interpolate(localFrame, [0, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const leafScale = interpolate(localFrame, [15, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  const fruitScale = interpolate(localFrame, [35, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(2)),
  });

  const sway = Math.sin(frame * 0.05) * 2;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `rotate(${sway}deg)`,
        transformOrigin: "bottom center",
      }}
    >
      <svg width="160" height="240" viewBox="0 0 80 120">
        {/* Main stem */}
        <line
          x1="40"
          y1="120"
          x2="40"
          y2={120 - 80 * growth}
          stroke={config.stemColor}
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Branch stems */}
        {growth > 0.4 && (
          <>
            <line
              x1="40"
              y1={120 - 50 * growth}
              x2={25}
              y2={120 - 65 * growth}
              stroke={config.stemColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity={interpolate(growth, [0.4, 0.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
            />
            <line
              x1="40"
              y1={120 - 55 * growth}
              x2={58}
              y2={120 - 70 * growth}
              stroke={config.stemColor}
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity={interpolate(growth, [0.5, 0.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
            />
          </>
        )}

        {/* Leaves */}
        <g transform={`scale(${leafScale})`} style={{ transformOrigin: "40px 60px" }}>
          {/* Left leaf pair */}
          <ellipse cx="28" cy="65" rx="12" ry="6" fill={config.leafColor} transform="rotate(-30, 28, 65)" />
          <ellipse cx="22" cy="50" rx="10" ry="5" fill={config.leafColor} transform="rotate(-20, 22, 50)" opacity="0.9" />
          {/* Right leaf pair */}
          <ellipse cx="52" cy="58" rx="12" ry="6" fill={config.leafColor} transform="rotate(25, 52, 58)" />
          <ellipse cx="58" cy="45" rx="10" ry="5" fill={config.leafColor} transform="rotate(15, 58, 45)" opacity="0.9" />
          {/* Top leaves */}
          <ellipse cx="36" cy="38" rx="9" ry="5" fill={config.leafColor} transform="rotate(-10, 36, 38)" />
          <ellipse cx="48" cy="35" rx="9" ry="5" fill={config.leafColor} transform="rotate(10, 48, 35)" />
        </g>

        {/* Fruits */}
        {config.fruitShape !== "none" && (
          <g transform={`scale(${fruitScale})`} style={{ transformOrigin: "40px 50px" }}>
            {config.fruitShape === "circle" ? (
              <>
                <circle cx="24" cy="55" r={config.fruitSize} fill={config.fruitColor} />
                <circle cx="26" cy="53" r="2" fill="#FFFFFF50" />
                <circle cx="55" cy="48" r={config.fruitSize * 0.85} fill={config.fruitColor} />
                <circle cx="57" cy="46" r="1.8" fill="#FFFFFF50" />
                <circle cx="38" cy="35" r={config.fruitSize * 0.7} fill={config.fruitColor} opacity="0.9" />
              </>
            ) : (
              <>
                {/* Strawberry drop shapes */}
                <path
                  d={`M 24 60 Q 24 50 28 48 Q 24 48 20 50 Q 20 58 24 60 Z`}
                  fill={config.fruitColor}
                />
                <path
                  d={`M 55 52 Q 55 42 59 40 Q 55 40 51 42 Q 51 50 55 52 Z`}
                  fill={config.fruitColor}
                />
                {/* Seed dots */}
                <circle cx="24" cy="54" r="0.8" fill="#FFD700" />
                <circle cx="55" cy="46" r="0.8" fill="#FFD700" />
              </>
            )}
          </g>
        )}

        {/* Extra herb leaves for herbs type */}
        {type === "herbs" && (
          <g transform={`scale(${leafScale})`} style={{ transformOrigin: "40px 55px" }}>
            <ellipse cx="32" cy="30" rx="7" ry="4" fill="#558B2F" transform="rotate(-15, 32, 30)" />
            <ellipse cx="50" cy="28" rx="7" ry="4" fill="#558B2F" transform="rotate(15, 50, 28)" />
            <ellipse cx="40" cy="25" rx="6" ry="4" fill="#689F38" />
          </g>
        )}
      </svg>
    </div>
  );
};
