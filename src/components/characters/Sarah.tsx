import { useCurrentFrame } from "remotion";

type Expression = "tired" | "frustrated" | "happy";

export const Sarah: React.FC<{
  expression?: Expression;
  x?: number;
  y?: number;
  scale?: number;
  headShake?: boolean;
}> = ({ expression = "tired", x = 400, y = 300, scale = 1, headShake = false }) => {
  const frame = useCurrentFrame();

  const shakeX = headShake ? Math.sin(frame * 0.8) * 8 : 0;

  const mouthPath =
    expression === "happy"
      ? "M 35 62 Q 45 72 55 62"
      : expression === "frustrated"
        ? "M 35 68 Q 45 60 55 68"
        : "M 38 65 L 52 65";

  const eyebrowY = expression === "frustrated" ? -3 : expression === "tired" ? 2 : 0;
  const eyeScale = expression === "tired" ? 0.7 : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `scale(${scale}) translateX(${shakeX}px)`,
      }}
    >
      <svg width="90" height="120" viewBox="0 0 90 120">
        {/* Hair */}
        <ellipse cx="45" cy="30" rx="35" ry="32" fill="#5C3D2E" />
        {/* Head */}
        <ellipse cx="45" cy="40" rx="28" ry="30" fill="#FDBCB4" />
        {/* Eyebrows */}
        <line x1="28" y1={32 + eyebrowY} x2="40" y2={30 + eyebrowY} stroke="#5C3D2E" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="50" y1={30 + eyebrowY} x2="62" y2={32 + eyebrowY} stroke="#5C3D2E" strokeWidth="2.5" strokeLinecap="round" />
        {/* Eyes */}
        <ellipse cx="34" cy="40" rx="4" ry={4 * eyeScale} fill="#333" />
        <ellipse cx="56" cy="40" rx="4" ry={4 * eyeScale} fill="#333" />
        {/* Eye highlights */}
        <circle cx="36" cy="38" r="1.5" fill="#FFF" />
        <circle cx="58" cy="38" r="1.5" fill="#FFF" />
        {/* Mouth */}
        <path d={mouthPath} stroke="#C0392B" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Blush */}
        {expression === "happy" && (
          <>
            <ellipse cx="25" cy="50" rx="6" ry="3" fill="#FFB6C180" />
            <ellipse cx="65" cy="50" rx="6" ry="3" fill="#FFB6C180" />
          </>
        )}
        {/* Body */}
        <rect x="25" y="68" width="40" height="50" rx="8" fill="#3498DB" />
        {/* Arms */}
        <rect x="10" y="72" width="18" height="10" rx="5" fill="#3498DB" />
        <rect x="62" y="72" width="18" height="10" rx="5" fill="#3498DB" />
      </svg>
    </div>
  );
};
