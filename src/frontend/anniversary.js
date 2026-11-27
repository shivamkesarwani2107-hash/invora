import OccasionGallery from "./OccasionGallery";

const themes = [
  {
    id: "timeless-love",
    name: "Timeless Love",
    description: "A celebration of love that never grows old.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
    colors: ["#8B5E65", "#E8D6CA", "#F6EFE9"],
  },
  {
    id: "rose-gold",
    name: "Rose Gold",
    description: "Warm rose gold with elegant romantic details.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85",
    colors: ["#C58A83", "#F0D8D1", "#A76E68"],
  },
  {
    id: "eternal-romance",
    name: "Eternal Romance",
    description: "Soft florals and a romantic atmosphere.",
    image:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85",
    colors: ["#B78C94", "#F3E6E7", "#80616C"],
  },
  {
    id: "classic-anniversary",
    name: "Classic Elegance",
    description: "Traditional beauty with a timeless look.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85",
    colors: ["#B49A73", "#F4EBD9", "#76644C"],
  },
  {
    id: "minimal-anniversary",
    name: "Simply Us",
    description: "A minimal invitation celebrating two hearts.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85",
    colors: ["#D9D2C8", "#FFFFFF", "#988C7D"],
  },
  {
    id: "garden-love",
    name: "Garden Love",
    description: "Inspired by nature, greenery and love.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85",
    colors: ["#7F9277", "#E8EBDD", "#C7B99B"],
  },
];

function Anniversary() {
  return (
    <OccasionGallery
      occasion="anniversary"
      eyebrow="CELEBRATING A LOVE THAT LASTS"
      title="Love deserves to be celebrated."
      subtitle="Anniversary"
      description="Celebrate the years, memories and moments that make your love story one of a kind."
      heroImage="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=90"
      accent="#B58B83"
      themes={themes}
    />
  );
}

export default Anniversary;