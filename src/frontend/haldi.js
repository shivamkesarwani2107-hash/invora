import React from "react";
import OccasionGallery from "./OccasionGallery";

const themes = [
  {
    id: "sunshine",
    name: "Sunshine",
    category: "YELLOW · JOYFUL",
    description: "A little sunshine and a lot of happiness.",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=90",
    colors: ["#F5D96B", "#674C19", "#FFF4C7"],
  },
  {
    id: "marigold-magic",
    name: "Marigold Magic",
    category: "FLORAL · TRADITION",
    description: "Inspired by flowers and festive traditions.",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1000&q=90",
    colors: ["#D89A29", "#FFF5DC", "#F3CF75"],
  },
  {
    id: "lemon-garden",
    name: "Lemon Garden",
    category: "FRESH · BOTANICAL",
    description: "Fresh colours with a garden-inspired feel.",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=90",
    colors: ["#F9EDAA", "#4F5B32", "#D6BD50"],
  },
  {
    id: "traditional-haldi",
    name: "Traditional Haldi",
    category: "INDIAN · HERITAGE",
    description: "A beautiful tribute to Indian celebrations.",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=90",
    colors: ["#D9A52E", "#FFF5D9", "#F4D783"],
  },
  {
    id: "mango-mood",
    name: "Mango Mood",
    category: "VIBRANT · PLAYFUL",
    description: "Warm mango shades and playful details.",
    image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=90",
    colors: ["#E9B448", "#603F20", "#FFEDB7"],
  },
  {
    id: "golden-glow",
    name: "Golden Glow",
    category: "GOLD · FESTIVE",
    description: "Let your celebration shine in golden tones.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af8bc?auto=format&fit=crop&w=1000&q=90",
    colors: ["#B98927", "#FFF3D7", "#F1D28B"],
  },
];

function Haldi() {
  return (
    <OccasionGallery
      occasion="haldi"
      eyebrow="A LITTLE SUNSHINE"
      title="A little sunshine & lots of love."
      subtitle="Yellow skies. Happy hearts."
      description="Bright yellows, marigold-inspired details and cheerful invitation designs made for a celebration filled with laughter, traditions and happiness."
      heroImage="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=2000&q=95"
      accent="#C29336"
      themes={themes}
    />
  );
}

export default Haldi;