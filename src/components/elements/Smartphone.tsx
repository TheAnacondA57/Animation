import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const AppStep1: React.FC<{ tapFrame: number }> = ({ tapFrame }) => {
  const frame = useCurrentFrame();
  const selected = frame >= tapFrame + 5;

  return (
    <div style={{ padding: 20 }}>
      <div style={{ fontFamily: "system-ui", fontSize: 18, fontWeight: 700, color: "#1E3A5F", marginBottom: 16 }}>
        Choose your basket
      </div>
      {["Family", "Solo", "Veggie"].map((name, i) => (
        <div
          key={i}
          style={{
            padding: "14px 20px",
            marginBottom: 10,
            borderRadius: 14,
            backgroundColor: selected && i === 0 ? "#8BC34A" : "#F5F5F5",
            color: selected && i === 0 ? "#FFF" : "#333",
            fontFamily: "system-ui",
            fontWeight: 600,
            fontSize: 16,
            border: selected && i === 0 ? "2px solid #2D5A27" : "2px solid transparent",
            transition: "all 0.2s",
          }}
        >
          {name}
        </div>
      ))}
    </div>
  );
};

const AppStep2: React.FC<{ tapFrame: number }> = ({ tapFrame }) => {
  const frame = useCurrentFrame();
  const selected = frame >= tapFrame + 5;

  return (
    <div style={{ padding: 20 }}>
      <div style={{ fontFamily: "system-ui", fontSize: 18, fontWeight: 700, color: "#1E3A5F", marginBottom: 16 }}>
        Pick a time slot
      </div>
      {["18h00", "18h30", "19h00"].map((slot, i) => (
        <div
          key={i}
          style={{
            padding: "14px 20px",
            marginBottom: 10,
            borderRadius: 14,
            backgroundColor: selected && i === 1 ? "#FF6B35" : "#F5F5F5",
            color: selected && i === 1 ? "#FFF" : "#333",
            fontFamily: "system-ui",
            fontWeight: 600,
            fontSize: 16,
            border: selected && i === 1 ? "2px solid #C0441A" : "2px solid transparent",
          }}
        >
          {slot}
        </div>
      ))}
    </div>
  );
};

const AppStep3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const checkScale = spring({ frame, fps, config: { damping: 8 } });

  return (
    <div
      style={{
        padding: 20,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
      }}
    >
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          backgroundColor: "#4CAF50",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${checkScale})`,
        }}
      >
        <svg width="40" height="40" viewBox="0 0 40 40">
          <path d="M10 20 L17 28 L30 12" stroke="white" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div
        style={{
          marginTop: 16,
          fontFamily: "system-ui",
          fontSize: 22,
          fontWeight: 800,
          color: "#1E3A5F",
        }}
      >
        Confirmed!
      </div>
    </div>
  );
};

export const GiantSmartphone: React.FC<{
  entryFrame?: number;
  step1Tap?: number;
  step2Start?: number;
  step2Tap?: number;
  step3Start?: number;
}> = ({
  entryFrame = 0,
  step1Tap = 20,
  step2Start = 40,
  step2Tap = 50,
  step3Start = 80,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - entryFrame;
  if (localFrame < 0) return null;

  const slideUp = spring({ frame: localFrame, fps, config: { damping: 12, stiffness: 80 } });

  const currentStep = localFrame < step2Start ? 1 : localFrame < step3Start ? 2 : 3;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: `translate(-50%, ${interpolate(slideUp, [0, 1], [200, -50])}px) rotate(${5 * (1 - slideUp)}deg)`,
      }}
    >
      {/* Phone frame */}
      <div
        style={{
          width: 320,
          height: 580,
          backgroundColor: "#1a1a1a",
          borderRadius: 40,
          padding: 12,
          boxShadow: "0 20px 60px rgba(0,0,0,0.3), 0 0 0 2px #333",
        }}
      >
        {/* Notch */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: "50%",
            transform: "translateX(-50%)",
            width: 120,
            height: 28,
            backgroundColor: "#1a1a1a",
            borderRadius: "0 0 16px 16px",
            zIndex: 10,
          }}
        />
        {/* Screen */}
        <div
          style={{
            width: "100%",
            height: "100%",
            backgroundColor: "#FFFFFF",
            borderRadius: 30,
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Status bar */}
          <div
            style={{
              height: 40,
              backgroundColor: "#2D5A27",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              paddingTop: 8,
            }}
          >
            <span style={{ color: "#FFF", fontFamily: "system-ui", fontWeight: 700, fontSize: 14 }}>
              FreshPark
            </span>
          </div>

          {/* App content */}
          <div style={{ position: "relative", height: "calc(100% - 40px)" }}>
            {currentStep === 1 && <AppStep1 tapFrame={step1Tap} />}
            {currentStep === 2 && <AppStep2 tapFrame={step2Tap} />}
            {currentStep === 3 && <AppStep3 />}
          </div>
        </div>
      </div>

      {/* Tap finger */}
      {localFrame >= step1Tap - 5 && localFrame < step3Start && (
        <div
          style={{
            position: "absolute",
            right: -30,
            bottom: 200,
            fontSize: 50,
            transform: `scale(${Math.sin(localFrame * 0.3) > 0 ? 1 : 0.9})`,
            opacity: interpolate(
              localFrame,
              [step1Tap - 5, step1Tap, step3Start - 10, step3Start],
              [0, 1, 1, 0]
            ),
          }}
        >
          👆
        </div>
      )}

      {/* Step indicators */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 12,
          marginTop: 20,
        }}
      >
        {["Choose", "Reserve", "Pick up"].map((label, i) => {
          const isActive = currentStep === i + 1;
          const isPast = currentStep > i + 1;
          return (
            <div key={i} style={{ textAlign: "center" }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  backgroundColor: isPast ? "#4CAF50" : isActive ? "#FF6B35" : "#DDD",
                  color: "#FFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "system-ui",
                  fontWeight: 700,
                  fontSize: 16,
                  margin: "0 auto 6px",
                }}
              >
                {isPast ? "✓" : i + 1}
              </div>
              <span
                style={{
                  fontFamily: "system-ui",
                  fontSize: 13,
                  fontWeight: isActive ? 700 : 400,
                  color: isActive ? "#1E3A5F" : "#999",
                }}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
