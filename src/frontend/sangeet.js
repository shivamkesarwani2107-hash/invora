import React from "react";
import OccasionGallery from "./OccasionGallery";

const themes = [
  {
    id: "midnight-music",
    name: "Midnight Music",
    category: "MIDNIGHT · GLAM",
    description: "A glamorous night under the lights.",
    image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=90",
    colors: ["#171522", "#F7F0E7", "#D0B276"],
  },
  {
    id: "purple-nights",
    name: "Purple Nights",
    category: "PURPLE · DREAMY",
    description: "Romantic purple tones and dreamy details.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=90",
    colors: ["#392448", "#F7EAEA", "#C5A3DC"],
  },
  {
    id: "golden-rhythm",
    name: "Golden Rhythm",
    category: "GOLD · MUSIC",
    description: "Golden moments with festive energy.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af8bc?auto=format&fit=crop&w=1000&q=90",
    colors: ["#7D5724", "#FFF1D1", "#E5BD70"],
  },
  {
    id: "royal-celebration",
    name: "Royal Celebration",
    category: "ROYAL · FESTIVE",
    description: "An unforgettable royal musical evening.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=90",
    colors: ["#272C50", "#F5EBD8", "#C8A96B"],
  },
  {
    id: "bollywood-glam",
    name: "Bollywood Glam",
    category: "BOLD · GLAMOUR",
    description: "Big energy and Bollywood-inspired glamour.",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=90",
    colors: ["#8B3428", "#FFF0D7", "#E9B968"],
  },
  {
    id: "modern-sangeet",
    name: "Modern Sangeet",
    category: "MODERN · CHIC",
    description: "Contemporary style with a festive soul.",
    image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1000&q=90",
    colors: ["#E8D9C7", "#4B392C", "#B48C60"],
  },
];

function Sangeet() {
  return (
    <OccasionGallery
      occasion="sangeet"
      eyebrow="MUSIC · MAGIC · MEMORIES"
      title="Dance to the rhythm of love."
      subtitle="One night. A thousand memories."
      description="Bring your musical night to life with bold colours, beautiful details and invitation designs made for a celebration that never stops."
      heroImage="https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=2000&q=95"
      accent="#C4A366"
      themes={themes}
    />
  );
}

export default Sangeet;