import React from "react";
import OccasionGallery from "./OccasionGallery";

const themes = [
  {
    id: "champagne-evening",
    name: "Champagne Evening",
    category: "CHAMPAGNE · ELEGANT",
    description: "Soft champagne tones and refined details.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=90",
    colors: ["#E9D9C5", "#48362B", "#B38C54"],
  },
  {
    id: "black-tie",
    name: "Black Tie",
    category: "BLACK · LUXURY",
    description: "Classic black and timeless golden accents.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=90",
    colors: ["#171717", "#F7F2E8", "#C6A56A"],
  },
  {
    id: "royal-reception",
    name: "Royal Reception",
    category: "ROYAL · HERITAGE",
    description: "An evening filled with royal elegance.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=90",
    colors: ["#38202C", "#F8EAD5", "#D0AE6C"],
  },
  {
    id: "pearl-luxury",
    name: "Pearl Luxury",
    category: "PEARL · PREMIUM",
    description: "Subtle shades with beautiful sophistication.",
    image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1000&q=90",
    colors: ["#EEE6D8", "#574337", "#AA8751"],
  },
  {
    id: "emerald-evening",
    name: "Emerald Evening",
    category: "EMERALD · EVENING",
    description: "Deep green tones and delicate golden details.",
    image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=90",
    colors: ["#173E35", "#F3EAD7", "#B7A36B"],
  },
  {
    id: "rosewood",
    name: "Rosewood",
    category: "ROSE · ROMANTIC",
    description: "Romantic rose shades for an elegant evening.",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1000&q=90",
    colors: ["#592E35", "#F7E9E0", "#D1A37F"],
  },
];

function Reception() {
  return (
    <OccasionGallery
      occasion="reception"
      eyebrow="AN EVENING OF ELEGANCE"
      title="An evening to remember."
      subtitle="Celebrate the beginning of something beautiful."
      description="Explore elegant invitations for an unforgettable evening with your favourite people. Sophisticated details, beautiful palettes and timeless designs."
      heroImage="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=2000&q=95"
      accent="#A18460"
      themes={themes}
    />
  );
}

export default Reception;