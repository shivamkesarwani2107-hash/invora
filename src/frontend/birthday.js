import OccasionGallery from "./OccasionGallery";

const themes = [
  {
    id: "birthday-dream",
    name: "Birthday Dream",
    description: "Soft pastel colors and dreamy birthday details.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=85",
    colors: ["#E8B4C8", "#F8E8EF", "#C8A2C8"],
  },
  {
    id: "golden-birthday",
    name: "Golden Celebration",
    description: "A sophisticated celebration with golden accents.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85",
    colors: ["#C5A46D", "#F4E8CC", "#8B7355"],
  },
  {
    id: "modern-birthday",
    name: "Modern Party",
    description: "Bold, modern and effortlessly stylish.",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85",
    colors: ["#222222", "#D9C6A5", "#F6F2EC"],
  },
  {
    id: "floral-birthday",
    name: "Floral Birthday",
    description: "Flowers, softness and beautiful little details.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85",
    colors: ["#D8B6A1", "#F5E7DE", "#8E9A78"],
  },
  {
    id: "midnight-birthday",
    name: "Midnight",
    description: "A dramatic evening celebration.",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85",
    colors: ["#25213B", "#C6A56B", "#E8DCCB"],
  },
  {
    id: "minimal-birthday",
    name: "Minimal",
    description: "Clean typography and understated beauty.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85",
    colors: ["#E9E4DC", "#B5A795", "#FFFFFF"],
  },
];

function Birthday() {
  return (
    <OccasionGallery
      occasion="birthday"
      eyebrow="A DAY THAT IS ALL YOURS"
      title="Celebrate another beautiful chapter."
      subtitle="Birthdays"
      description="Make their special day unforgettable with an invitation that feels just as joyful, personal and beautiful as they are."
      heroImage="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1800&q=90"
      accent="#C58C9E"
      themes={themes}
    />
  );
}

export default Birthday;