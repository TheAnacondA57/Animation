export const colors = {
  greenDark: "#2D5A27",
  greenLight: "#8BC34A",
  greenMedium: "#4CAF50",

  orangePrimary: "#FF6B35",
  orangeLight: "#FF8C42",
  yellowGold: "#FFD700",

  navy: "#1E3A5F",
  cream: "#FFF8E7",
  white: "#FFFFFF",

  success: "#4CAF50",
  error: "#FF4444",

  gradients: {
    sunset: "linear-gradient(180deg, #FF8C42 0%, #6B2D5C 100%)",
    fresh: "linear-gradient(135deg, #8BC34A 0%, #2D5A27 100%)",
    cta: "linear-gradient(135deg, #FF6B35 0%, #FF8C42 100%)",
    hero: "linear-gradient(180deg, #2D5A27 0%, #8BC34A 50%, #FFF8E7 100%)",
  },
};

export const shadows = {
  soft: "0 4px 20px rgba(0, 0, 0, 0.1)",
  medium: "0 8px 30px rgba(0, 0, 0, 0.15)",
  strong: "0 12px 40px rgba(0, 0, 0, 0.2)",
  glow: (color: string) => `0 0 30px ${color}40`,
  text: "4px 4px 0px #2D5A27",
};
