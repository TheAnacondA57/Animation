import { useCurrentFrame } from "remotion";

type EmployeeAction = "watering" | "picking" | "standing";

export const OfficeEmployee: React.FC<{
  poloColor?: string;
  action?: EmployeeAction;
  x?: number;
  y?: number;
  scale?: number;
}> = ({ poloColor = "#3498DB", action = "standing", x = 0, y = 0, scale = 1 }) => {
  const frame = useCurrentFrame();

  // Watering: arm tilts down cyclically
  const waterAngle = action === "watering" ? Math.sin(frame * 0.15) * 10 - 15 : 0;
  // Picking: arm reaches up
  const pickAngle = action === "picking" ? -40 + Math.sin(frame * 0.2) * 5 : 0;
  const rightArmAngle = action === "watering" ? waterAngle : action === "picking" ? pickAngle : 0;

  // Happy bobble for standing
  const bobble = action === "standing" ? Math.sin(frame * 0.1) * 2 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `scale(${scale}) translateY(${bobble}px)`,
      }}
    >
      <svg width="80" height="120" viewBox="0 0 80 120">
        {/* Hair */}
        <ellipse cx="40" cy="22" rx="20" ry="18" fill="#5C3D2E" />
        {/* Head */}
        <ellipse cx="40" cy="28" rx="18" ry="17" fill="#FDBCB4" />
        {/* Eyes */}
        <circle cx="34" cy="26" r="2.5" fill="#333" />
        <circle cx="46" cy="26" r="2.5" fill="#333" />
        {/* Eye highlights */}
        <circle cx="35" cy="25" r="1" fill="#FFF" />
        <circle cx="47" cy="25" r="1" fill="#FFF" />
        {/* Smile */}
        <path d="M 33 34 Q 40 42 47 34" stroke="#C0392B" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        {/* Blush */}
        <ellipse cx="28" cy="32" rx="4" ry="2" fill="#FFB6C180" />
        <ellipse cx="52" cy="32" rx="4" ry="2" fill="#FFB6C180" />

        {/* Polo shirt body */}
        <rect x="24" y="44" width="32" height="40" rx="6" fill={poloColor} />
        {/* Collar */}
        <path d="M 32 44 L 40 50 L 48 44" stroke={poloColor} strokeWidth="3" fill="none" />
        <line x1="32" y1="44" x2="40" y2="50" stroke="#00000020" strokeWidth="1.5" />
        <line x1="48" y1="44" x2="40" y2="50" stroke="#00000020" strokeWidth="1.5" />

        {/* Left arm (static) */}
        <rect x="8" y="48" width="18" height="9" rx="4.5" fill={poloColor} />
        <circle cx="8" cy="52" r="5" fill="#FDBCB4" />

        {/* Right arm (animated) */}
        <g transform={`rotate(${rightArmAngle}, 54, 52)`}>
          <rect x="54" y="48" width="18" height="9" rx="4.5" fill={poloColor} />
          <circle cx="72" cy="52" r="5" fill="#FDBCB4" />
          {/* Watering can */}
          {action === "watering" && (
            <g transform="translate(64, 40)">
              <rect x="0" y="0" width="14" height="10" rx="2" fill="#607D8B" />
              <rect x="12" y="-2" width="6" height="3" rx="1" fill="#607D8B" />
              {/* Water drops */}
              <circle cx="16" cy="4" r="1.2" fill="#42A5F5" opacity={Math.sin(frame * 0.4) > 0 ? 1 : 0.3} />
              <circle cx="18" cy="7" r="1" fill="#42A5F5" opacity={Math.sin(frame * 0.4 + 1) > 0 ? 1 : 0.3} />
            </g>
          )}
          {/* Fruit in hand when picking */}
          {action === "picking" && (
            <circle cx="72" cy="45" r="5" fill="#E53935" />
          )}
        </g>

        {/* Pants */}
        <rect x="26" y="82" width="12" height="30" rx="4" fill="#37474F" />
        <rect x="42" y="82" width="12" height="30" rx="4" fill="#37474F" />
        {/* Shoes */}
        <ellipse cx="32" cy="114" rx="8" ry="4" fill="#333" />
        <ellipse cx="48" cy="114" rx="8" ry="4" fill="#333" />
      </svg>
    </div>
  );
};
