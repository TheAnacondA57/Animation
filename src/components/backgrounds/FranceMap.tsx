import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig } from "remotion";

// SVG viewBox is 700x750, centered at viewport (960, 540)
// SVG origin in viewport = (960 - 350, 540 - 375) = (610, 165)
const SVG_OFFSET_X = 610;
const SVG_OFFSET_Y = 165;

// Coordinates are in SVG space, matching the France outline path
const regions: { name: string; product: string; svgX: number; svgY: number }[] = [
  { name: "Normandy", product: "🧀", svgX: 290, svgY: 190 },     // Northwest
  { name: "Brittany", product: "🥬", svgX: 170, svgY: 310 },    // West tip
  { name: "Alsace", product: "🥕", svgX: 550, svgY: 240 },      // Northeast
  { name: "Loire Valley", product: "🍇", svgX: 310, svgY: 420 },// Center
  { name: "Provence", product: "🍅", svgX: 490, svgY: 570 },    // Southeast
];

const FarmPin: React.FC<{
  region: typeof regions[0];
  entryFrame: number;
}> = ({ region, entryFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - entryFrame;
  if (localFrame < 0) return null;

  const scale = spring({ frame: localFrame, fps, config: { damping: 10, stiffness: 100 } });
  const labelOpacity = interpolate(localFrame, [10, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        left: region.svgX + SVG_OFFSET_X,
        top: region.svgY + SVG_OFFSET_Y,
        transform: `translate(-50%, -100%) scale(${scale})`,
        transformOrigin: "bottom center",
      }}
    >
      {/* Pin */}
      <div
        style={{
          width: 50,
          height: 50,
          borderRadius: "50% 50% 50% 0",
          backgroundColor: "#FF6B35",
          transform: "rotate(-45deg)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        }}
      >
        <span style={{ transform: "rotate(45deg)", fontSize: 24 }}>{region.product}</span>
      </div>
      {/* Label */}
      <div
        style={{
          position: "absolute",
          top: 55,
          left: "50%",
          transform: "translateX(-50%)",
          whiteSpace: "nowrap",
          fontFamily: "system-ui",
          fontSize: 16,
          fontWeight: 700,
          color: "#1E3A5F",
          backgroundColor: "#FFF8E7E0",
          padding: "4px 10px",
          borderRadius: 8,
          opacity: labelOpacity,
        }}
      >
        {region.name}
      </div>
    </div>
  );
};

export const FranceMapScene: React.FC<{ startFrame?: number }> = ({ startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  const mapOpacity = interpolate(localFrame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mapScale = interpolate(localFrame, [0, 20], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dashOffset = localFrame * 3;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #E8F5E9 0%, #C8E6C9 100%)",
      }}
    >
      {/* Map silhouette */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate(-50%, -50%) scale(${mapScale})`,
          opacity: mapOpacity,
        }}
      >
        <svg width="700" height="750" viewBox="0 0 700 750">
          {/* Simplified France outline */}
          <path
            d="M350 50 L480 80 L550 150 L580 250 L600 350 L580 450 L520 550 L480 600 L450 680 L400 720 L350 700 L280 680 L200 600 L150 500 L120 400 L130 300 L180 200 L250 120 L350 50Z"
            fill="#A5D6A7"
            stroke="#2D5A27"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Supply lines to Paris */}
          {regions.map((r, i) => {
            const lineOpacity = interpolate(localFrame, [40, 60], [0, 0.6], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <line
                key={i}
                x1={r.svgX}
                y1={r.svgY}
                x2={340}
                y2={300}
                stroke="#8BC34A"
                strokeWidth="3"
                strokeDasharray="10 6"
                strokeDashoffset={-dashOffset}
                opacity={lineOpacity}
              />
            );
          })}
          {/* Paris dot */}
          <circle cx={340} cy={300} r={12} fill="#FF6B35" stroke="#FFF" strokeWidth={3} />
        </svg>
      </div>

      {/* Farm pins */}
      {regions.map((region, i) => (
        <FarmPin key={i} region={region} entryFrame={startFrame + 20 + i * 15} />
      ))}

      {/* Bio badge */}
      {localFrame > 60 && (
        <div
          style={{
            position: "absolute",
            right: 120,
            top: 120,
            transform: `scale(${interpolate(localFrame, [60, 80], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}) rotate(${interpolate(localFrame, [60, 80], [180, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}deg)`,
          }}
        >
          <div
            style={{
              width: 110,
              height: 110,
              borderRadius: "50%",
              backgroundColor: "#2D5A27",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              border: "4px solid #8BC34A",
              boxShadow: "0 0 20px #8BC34A60",
            }}
          >
            <span style={{ color: "#FFF", fontSize: 14, fontWeight: 800 }}>ORGANIC</span>
            <span style={{ color: "#8BC34A", fontSize: 11, fontWeight: 600 }}>CERTIFIED</span>
            <span style={{ color: "#8BC34A", fontSize: 11, fontWeight: 600 }}>FARMING</span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
