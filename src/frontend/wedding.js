import React from "react";
import OccasionGallery from "./OccasionGallery";

const themes = [
  {
    id: "royal-elegance",
    name: "Royal Elegance",
    category: "ROYAL · HERITAGE",
    description: "A timeless celebration of love and grandeur.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=90",
    colors: ["#461C2B", "#C7A260", "#F8EAD8"],
  },
  {
    id: "garden-romance",
    name: "Garden Romance",
    category: "FLORAL · ROMANTIC",
    description: "Soft blooms and the beauty of nature.",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=90",
    colors: ["#E8E0D1", "#89977B", "#D8B9A0"],
  },
  {
    id: "minimal-love",
    name: "Minimal Love",
    category: "MODERN · MINIMAL",
    description: "Quiet details. Beautiful simplicity.",
    image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1000&q=90",
    colors: ["#F5F0E8", "#A98A56", "#49382D"],
  },
  {
    id: "golden-moments",
    name: "Golden Moments",
    category: "GOLD · LUXURY",
    description: "Golden tones for a treasured beginning.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af8bc?auto=format&fit=crop&w=1000&q=90",
    colors: ["#C6A66A", "#3E3024", "#F7E8C9"],
  },
  {
    id: "the-eternal",
    name: "The Eternal",
    category: "DARK · TIMELESS",
    description: "A love story written in timeless elegance.",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1000&q=90",
    colors: ["#171A28", "#F4E8CE", "#D4AF65"],
  },
  {
    id: "modern-muse",
    name: "Modern Muse",
    category: "CONTEMPORARY · CHIC",
    description: "A contemporary take on wedding elegance.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=90",
    colors: ["#D8C5B5", "#44352C", "#AA8061"],
  },
];

function Wedding() {
  return (
    <OccasionGallery
      occasion="wedding"
      eyebrow="A CELEBRATION OF FOREVER"
      title="The beginning of forever."
      subtitle="Two hearts. One beautiful story."
      description="Celebrate your love with thoughtfully designed wedding invitations inspired by timeless romance, beautiful traditions and the beginning of a lifetime together."
      heroImage="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=95"
      accent="#A18460"
      themes={themes}
    />
  );
}

export default Wedding;