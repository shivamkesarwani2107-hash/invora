import React from "react";
import OccasionGallery from "./OccasionGallery";

const themes = [
  {
    id: "mehndi-green",
    name: "Mehndi Green",
    category: "GREEN · TRADITION",
    description: "Traditional greens with graceful details.",
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1000&q=90",
    colors: ["#244C3B", "#F5EAD6", "#C7A66A"],
  },
  {
    id: "henna-heritage",
    name: "Henna Heritage",
    category: "HENNA · CULTURE",
    description: "Inspired by henna and heritage.",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=90",
    colors: ["#57352B", "#F4E5CF", "#C48B58"],
  },
  {
    id: "emerald-celebration",
    name: "Emerald Celebration",
    category: "EMERALD · LUXURY",
    description: "Deep emerald and delicate golden details.",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=90",
    colors: ["#123F36", "#F5EAD7", "#A7BD91"],
  },
  {
    id: "earthy-mehndi",
    name: "Earthy Mehndi",
    category: "EARTH · NATURAL",
    description: "Warm earthy colours and natural beauty.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=90",
    colors: ["#A88B68", "#30251C", "#E8D2AD"],
  },
  {
    id: "olive-garden",
    name: "Olive Garden",
    category: "OLIVE · BOTANICAL",
    description: "Olive tones inspired by nature.",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=90",
    colors: ["#626B43", "#F8EEDC", "#C7AE78"],
  },
  {
    id: "sage-mehndi",
    name: "Sage Mehndi",
    category: "SAGE · MODERN",
    description: "Soft sage and contemporary elegance.",
    image: "https://images.unsplash.com/photo-1478146896981-b80fe463a330?auto=format&fit=crop&w=1000&q=90",
    colors: ["#D9DFCE", "#435342", "#98A780"],
  },
];

function Mehndi() {
  return (
    <OccasionGallery
      occasion="mehndi"
      eyebrow="COLOURS OF CELEBRATION"
      title="Colors, laughter & traditions."
      subtitle="A celebration woven with beautiful memories."
      description="Inspired by henna, vibrant traditions, floral patterns and the warmth of family — find the invitation that tells your Mehndi story."
      heroImage="https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=2000&q=95"
      accent="#8D7657"
      themes={themes}
    />
  );
}

export default Mehndi;