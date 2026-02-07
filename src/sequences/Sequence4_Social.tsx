import {
  AbsoluteFill,
  useCurrentFrame,
} from "remotion";
import { ConfettiBurst } from "../components/effects/Confetti";
import { TestimonialCard } from "../components/ui/TestimonialCard";
import { StatsPanel } from "../components/ui/Counter";
import { Sparkles } from "../components/effects/Sparkles";
import { FloatingParticles } from "../components/effects/Particles";

export const Sequence4Social: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #1E3A5F 0%, #2D5A27 100%)",
      }}
    >
      {/* Floating particles background */}
      <FloatingParticles
        count={20}
        colors={["#8BC34A20", "#FF6B3520", "#FFD70020"]}
      />

      {/* Confetti burst at start */}
      <ConfettiBurst
        startFrame={0}
        duration={40}
        density={100}
        colors={["#8BC34A", "#FF6B35", "#FFD700", "#4CAF50"]}
      />

      {/* Floating stars background */}
      <Sparkles
        startFrame={30}
        duration={210}
        count={20}
        colors={["#FFD700"]}
        fullScreen={true}
      />

      {/* Testimonial 1 */}
      <TestimonialCard
        entryFrame={30}
        exitFrame={100}
        name="Marie, HR at TechCorp"
        quote="My colleagues love it! Teams even meet up at the stand now."
        rating={5}
        avatarColor="#E91E63"
        avatarEmoji="👩‍💼"
      />

      {/* Testimonial 2 */}
      <TestimonialCard
        entryFrame={100}
        exitFrame={170}
        name="Thomas, Senior Dev"
        quote="No more sad sandwiches. My girlfriend thanks me every evening!"
        rating={5}
        avatarColor="#3F51B5"
        avatarEmoji="👨‍💻"
      />

      {/* Stats panel */}
      {frame >= 170 && (
        <AbsoluteFill
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <StatsPanel
            startFrame={170}
            stats={[
              { value: "12,000+", label: "Happy employees" },
              { value: "98%", label: "Satisfaction" },
              { value: "150+", label: "Companies" },
            ]}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
