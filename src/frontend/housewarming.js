import OccasionGallery from "./OccasionGallery";

const themes = [
  {
    id: "new-home",
    name: "A New Beginning",
    description: "Celebrate the joy of a beautiful new home.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    colors: ["#C5AD8A", "#F4EDE3", "#8D795B"],
  },
  {
    id: "warm-home",
    name: "Warm & Cozy",
    description: "Warm tones and inviting home-inspired details.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
    colors: ["#C8A987", "#EEE3D2", "#92775C"],
  },
  {
    id: "modern-home",
    name: "Modern Living",
    description: "Minimal design for contemporary celebrations.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
    colors: ["#D8D5CF", "#FFFFFF", "#A39B8E"],
  },
  {
    id: "green-home",
    name: "Green Sanctuary",
    description: "A fresh celebration inspired by nature.",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85",
    colors: ["#8E9D83", "#E8EEE4", "#64745B"],
  },
  {
    id: "classic-home",
    name: "Classic Welcome",
    description: "Traditional warmth and timeless elegance.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    colors: ["#B8A17D", "#F1E9DC", "#857255"],
  },
  {
    id: "dream-home",
    name: "Dream Home",
    description: "A dreamy invitation to your new beginning.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
    colors: ["#D5C2AE", "#F6EEE8", "#A58C78"],
  },
];

function Housewarming() {
  return (
    <OccasionGallery
      occasion="housewarming"
      eyebrow="A PLACE TO CALL HOME"
      title="New home. New memories."
      subtitle="Housewarming"
      description="Open the doors to your new home and celebrate this beautiful beginning with the people who matter."
      heroImage="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=90"
      accent="#B79B78"
      themes={themes}
    />
  );
}

export default Housewarming;