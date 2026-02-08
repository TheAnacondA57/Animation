import { interpolate, useCurrentFrame } from "remotion";

export const FoodTruck: React.FC<{
  x?: number;
  y?: number;
  glowStartFrame?: number;
}> = ({ x = 0, y = 0, glowStartFrame = 0 }) => {
  const frame = useCurrentFrame();
  const localGlow = frame - glowStartFrame;

  const glowIntensity =
    localGlow > 0
      ? interpolate(localGlow, [0, 20], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const glowPulse = glowIntensity > 0 ? 0.6 + Math.sin(frame * 0.15) * 0.4 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
      }}
    >
      {/* Green glow behind truck */}
      {glowIntensity > 0 && (
        <div
          style={{
            position: "absolute",
            left: -20,
            top: -20,
            width: 340,
            height: 200,
            borderRadius: 20,
            backgroundColor: `rgba(139, 195, 74, ${glowPulse * 0.3})`,
            filter: "blur(20px)",
            zIndex: 0,
          }}
        />
      )}

      <svg width="300" height="160" viewBox="0 0 300 160" style={{ position: "relative", zIndex: 1 }}>
        {/* Truck body */}
        <rect x="20" y="40" width="260" height="90" rx="8" fill="#2D5A27" />

        {/* Serving window */}
        <rect x="120" y="50" width="80" height="55" rx="4" fill="#FFF8E7" />
        <rect x="124" y="54" width="72" height="47" rx="2" fill="#E8F5E9" />

        {/* Awning */}
        <path d="M 110 48 L 210 48 L 215 40 L 105 40 Z" fill="#FF6B35" />
        {/* Awning stripes */}
        <rect x="120" y="40" width="8" height="8" fill="#FFF8E7" />
        <rect x="140" y="40" width="8" height="8" fill="#FFF8E7" />
        <rect x="160" y="40" width="8" height="8" fill="#FFF8E7" />
        <rect x="180" y="40" width="8" height="8" fill="#FFF8E7" />
        <rect x="200" y="40" width="8" height="8" fill="#FFF8E7" />

        {/* Cab */}
        <rect x="230" y="55" width="50" height="75" rx="6" fill="#1E5A1E" />
        {/* Windshield */}
        <rect x="236" y="62" width="38" height="35" rx="3" fill="#87CEEB" />

        {/* FreshPark branding */}
        <text x="65" y="78" fontFamily="system-ui" fontWeight="900" fontSize="18" fill="#FFF8E7">
          FRESH
        </text>
        <text x="65" y="98" fontFamily="system-ui" fontWeight="900" fontSize="18" fill="#FF6B35">
          PARK
        </text>

        {/* Leaf logo */}
        <ellipse cx="48" cy="85" rx="14" ry="10" fill="#8BC34A" transform="rotate(-30, 48, 85)" />
        <line x1="48" y1="95" x2="48" y2="78" stroke="#2D5A27" strokeWidth="1.5" />

        {/* Wheels */}
        <circle cx="80" cy="135" r="18" fill="#333" />
        <circle cx="80" cy="135" r="10" fill="#666" />
        <circle cx="80" cy="135" r="4" fill="#999" />

        <circle cx="240" cy="135" r="18" fill="#333" />
        <circle cx="240" cy="135" r="10" fill="#666" />
        <circle cx="240" cy="135" r="4" fill="#999" />

        {/* Ground line */}
        <line x1="0" y1="153" x2="300" y2="153" stroke="#5D4037" strokeWidth="2" />

        {/* Produce in window */}
        <circle cx="140" cy="85" r="5" fill="#E53935" />
        <circle cx="155" cy="82" r="4" fill="#FF9800" />
        <circle cx="168" cy="86" r="5" fill="#8BC34A" />
        <circle cx="180" cy="83" r="4" fill="#D32F2F" />
      </svg>
    </div>
  );
};
