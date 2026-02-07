import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const FreshParkLogo: React.FC<{
  entryFrame?: number;
  size?: number;
  glow?: boolean;
  animated?: boolean;
}> = ({ entryFrame = 0, size = 1, glow = false, animated = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - entryFrame;
  if (localFrame < 0) return null;

  const scale = animated
    ? spring({ frame: localFrame, fps, config: { damping: 8, stiffness: 100 } })
    : 1;

  const rotation = animated
    ? interpolate(localFrame, [0, 30], [180, 0], { extrapolateRight: "clamp" })
    : 0;

  const glowPulse = glow ? Math.sin(frame * 0.1) * 0.3 + 0.7 : 0;

  return (
    <div
      style={{
        transform: `scale(${scale * size}) rotate(${rotation}deg)`,
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
      }}
    >
      {glow && (
        <div
          style={{
            position: "absolute",
            inset: -30,
            borderRadius: "50%",
            boxShadow: `0 0 ${60 * glowPulse}px #8BC34A80`,
            pointerEvents: "none",
          }}
        />
      )}
      <div style={{ display: "flex", gap: 4 }}>
        <span
          style={{
            fontFamily: "system-ui",
            fontWeight: 900,
            fontSize: 72,
            color: "#2D5A27",
            textShadow: "3px 3px 0px #1a3a18",
            letterSpacing: -2,
          }}
        >
          FRESH
        </span>
        <span
          style={{
            fontFamily: "system-ui",
            fontWeight: 900,
            fontSize: 72,
            color: "#FF6B35",
            textShadow: "3px 3px 0px #c04a1a",
            letterSpacing: -2,
          }}
        >
          PARK
        </span>
      </div>
      <div
        style={{
          fontFamily: "system-ui",
          fontSize: 20,
          fontWeight: 600,
          color: "#FFF8E7",
          letterSpacing: 6,
          marginTop: -4,
        }}
      >
        Organic delivered to you
      </div>
    </div>
  );
};
