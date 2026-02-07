import { interpolate, useCurrentFrame, Easing } from "remotion";

export const AnimatedCounter: React.FC<{
  from: number;
  to: number;
  startFrame: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  color?: string;
  fontSize?: number;
}> = ({
  from,
  to,
  startFrame,
  duration = 30,
  suffix = "",
  prefix = "",
  color = "#1E3A5F",
  fontSize = 48,
}) => {
  const frame = useCurrentFrame();

  const value = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [from, to],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    }
  );

  return (
    <span
      style={{
        fontFamily: "system-ui",
        fontWeight: 900,
        fontSize,
        color,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {prefix}
      {Math.round(value)}
      {suffix}
    </span>
  );
};

export const StatsPanel: React.FC<{
  startFrame: number;
  stats: { value: string; label: string }[];
}> = ({ startFrame, stats }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0) return null;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: 80,
      }}
    >
      {stats.map((stat, i) => {
        const delay = i * 10;
        const scale = interpolate(localFrame - delay, [0, 15], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              textAlign: "center",
              transform: `scale(${scale})`,
            }}
          >
            <div
              style={{
                fontFamily: "system-ui",
                fontWeight: 900,
                fontSize: 56,
                color: "#FF6B35",
                textShadow: "2px 2px 0px #c04a1a",
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontFamily: "system-ui",
                fontWeight: 600,
                fontSize: 20,
                color: "#FFF8E7",
                marginTop: 4,
              }}
            >
              {stat.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};
