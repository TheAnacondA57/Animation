import { useCurrentFrame } from "remotion";

export const FriendlyVendor: React.FC<{
  x?: number;
  y?: number;
  waving?: boolean;
}> = ({ x = 0, y = 0, waving = false }) => {
  const frame = useCurrentFrame();
  const waveAngle = waving ? Math.sin(frame * 0.3) * 20 : 0;

  return (
    <div style={{ position: "absolute", left: x, top: y }}>
      <svg width="80" height="110" viewBox="0 0 80 110">
        {/* Hat */}
        <rect x="20" y="2" width="40" height="12" rx="3" fill="#2D5A27" />
        <rect x="15" y="12" width="50" height="6" rx="2" fill="#2D5A27" />
        {/* Head */}
        <ellipse cx="40" cy="30" rx="22" ry="20" fill="#FDBCB4" />
        {/* Eyes */}
        <circle cx="33" cy="28" r="3" fill="#333" />
        <circle cx="47" cy="28" r="3" fill="#333" />
        <circle cx="34" cy="27" r="1.2" fill="#FFF" />
        <circle cx="48" cy="27" r="1.2" fill="#FFF" />
        {/* Smile */}
        <path d="M 30 38 Q 40 48 50 38" stroke="#C0392B" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Apron */}
        <rect x="22" y="50" width="36" height="45" rx="6" fill="#8BC34A" />
        <rect x="30" y="55" width="20" height="15" rx="3" fill="#FFF8E7" />
        {/* Arms */}
        <g transform={`rotate(${-waveAngle}, 58, 55)`}>
          <rect x="56" y="52" width="20" height="10" rx="5" fill="#FDBCB4" />
          {/* Hand */}
          <circle cx="76" cy="57" r="6" fill="#FDBCB4" />
        </g>
        <rect x="4" y="55" width="20" height="10" rx="5" fill="#FDBCB4" />
      </svg>
    </div>
  );
};
