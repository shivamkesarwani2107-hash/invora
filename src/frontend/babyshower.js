import OccasionGallery from "./OccasionGallery";

const themes = [
  {
    id: "little-clouds",
    name: "Little Clouds",
    description: "Soft clouds and dreamy baby shower details.",
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=85",
    colors: ["#D9E6ED", "#FFFFFF", "#B6C9D8"],
  },
  {
    id: "blush-baby",
    name: "Blush & Bloom",
    description: "A delicate celebration with soft blush tones.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85",
    colors: ["#E8C4CA", "#FAF0F1", "#C6A3AD"],
  },
  {
    id: "neutral-dream",
    name: "Neutral Dreams",
    description: "Warm neutral tones for a modern celebration.",
    image:
      "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=900&q=85",
    colors: ["#D8C8B5", "#F3ECE3", "#AA947B"],
  },
  {
    id: "little-sunshine",
    name: "Little Sunshine",
    description: "Warm sunshine and cheerful golden shades.",
    image:
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=900&q=85",
    colors: ["#E8C66A", "#F9F1CF", "#C9A84C"],
  },
  {
    id: "sage-baby",
    name: "Sage & Sweet",
    description: "Fresh sage tones and elegant simplicity.",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85",
    colors: ["#A6B29A", "#E8EDE3", "#71816A"],
  },
  {
    id: "storybook",
    name: "Storybook",
    description: "A magical invitation for a little new story.",
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=85",
    colors: ["#D7C7E5", "#F4EEF8", "#B7A1C8"],
  },
];

function BabyShower() {
  return (
    <OccasionGallery
      occasion="baby-shower"
      eyebrow="A LITTLE MIRACLE IS ON THE WAY"
      title="A little love. A big celebration."
      subtitle="Baby Shower"
      description="Celebrate the sweetest new beginning with a beautiful invitation for the little one on the way."
      heroImage="https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1800&q=90"
      accent="#A6B7C8"
      themes={themes}
    />
  );
}

export default BabyShower;