import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const TestimonialCard: React.FC<{
  entryFrame: number;
  exitFrame: number;
  name: string;
  quote: string;
  rating?: number;
  avatarColor?: string;
  avatarEmoji?: string;
}> = ({
  entryFrame,
  exitFrame,
  name,
  quote,
  rating = 5,
  avatarColor = "#3498DB",
  avatarEmoji = "👩",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entryLocal = frame - entryFrame;
  const exitLocal = frame - exitFrame;

  if (entryLocal < 0 || exitLocal > 20) return null;

  const slideIn = spring({ frame: Math.max(0, entryLocal), fps, config: { damping: 10, stiffness: 80 } });
  const slideOut = exitLocal > 0
    ? interpolate(exitLocal, [0, 20], [0, 1], { extrapolateRight: "clamp" })
    : 0;

  const x = interpolate(slideIn, [0, 1], [600, 0]) + interpolate(slideOut, [0, 1], [0, -600]);
  const opacity = interpolate(slideOut, [0, 1], [1, 0]);

  // Typewriter effect for quote
  const typewriterFrame = entryLocal - 20;
  const visibleChars = typewriterFrame > 0
    ? Math.min(Math.floor(typewriterFrame * 1.5), quote.length)
    : 0;

  // Stars stagger
  const starsStartFrame = entryLocal - 50;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: `translate(calc(-50% + ${x}px), -50%)`,
        opacity,
        width: 700,
      }}
    >
      <div
        style={{
          backgroundColor: "#FFF8E7",
          borderRadius: 24,
          padding: "40px 48px",
          boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
          position: "relative",
        }}
      >
        {/* Quote marks */}
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 24,
            fontSize: 60,
            color: "#8BC34A30",
            fontFamily: "Georgia, serif",
            lineHeight: 1,
          }}
        >
          &ldquo;
        </div>

        {/* Avatar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              backgroundColor: avatarColor,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
            }}
          >
            {avatarEmoji}
          </div>
          <div
            style={{
              fontFamily: "system-ui",
              fontWeight: 700,
              fontSize: 18,
              color: "#1E3A5F",
            }}
          >
            {name}
          </div>
        </div>

        {/* Quote */}
        <div
          style={{
            fontFamily: "Georgia, serif",
            fontSize: 24,
            color: "#333",
            lineHeight: 1.5,
            fontStyle: "italic",
            minHeight: 70,
          }}
        >
          {quote.substring(0, visibleChars)}
          {visibleChars < quote.length && (
            <span style={{ opacity: Math.sin(frame * 0.5) > 0 ? 1 : 0 }}>|</span>
          )}
        </div>

        {/* Stars */}
        <div style={{ display: "flex", gap: 6, marginTop: 16 }}>
          {Array.from({ length: rating }, (_, i) => {
            const starScale = starsStartFrame - i * 4 > 0
              ? interpolate(starsStartFrame - i * 4, [0, 8], [0, 1], { extrapolateRight: "clamp" })
              : 0;
            return (
              <span
                key={i}
                style={{
                  fontSize: 28,
                  transform: `scale(${starScale})`,
                  display: "inline-block",
                }}
              >
                ⭐
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
