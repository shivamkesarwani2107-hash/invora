import OccasionGallery from "./OccasionGallery";

const themes = [
  {
    id: "diamond-promise",
    name: "Diamond Promise",
    description: "Elegant details for a beautiful promise.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
    colors: ["#C5B18C", "#F6F0E3", "#8D7957"],
  },
  {
    id: "blush-engagement",
    name: "Blush Romance",
    description: "Romantic blush tones and delicate details.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85",
    colors: ["#D6A5AA", "#F6E9EA", "#9E7379"],
  },
  {
    id: "royal-promise",
    name: "Royal Promise",
    description: "A luxurious celebration of two hearts.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85",
    colors: ["#4E354D", "#D5B57D", "#F3E9D9"],
  },
  {
    id: "garden-engagement",
    name: "Garden Romance",
    description: "Nature-inspired elegance for your engagement.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85",
    colors: ["#829276", "#E9EDE2", "#C7B58E"],
  },
  {
    id: "modern-engagement",
    name: "Modern Couple",
    description: "Clean, contemporary and beautifully simple.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85",
    colors: ["#292929", "#D8C7A9", "#F5F2EC"],
  },
  {
    id: "eternal-promise",
    name: "Eternal Promise",
    description: "Classic romance with timeless beauty.",
    image:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85",
    colors: ["#AA8286", "#F3E5E4", "#765D62"],
  },
];

function Engagement() {
  return (
    <OccasionGallery
      occasion="engagement"
      eyebrow="A PROMISE OF FOREVER"
      title="The beginning of us."
      subtitle="Engagement"
      description="Celebrate the beautiful moment when two hearts decide to write their forever together."
      heroImage="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=90"
      accent="#C0A478"
      themes={themes}
    />
  );
}

export default Engagement;