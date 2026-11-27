import OccasionGallery from "./OccasionGallery";

const themes = [
  {
    id: "memories-forever",
    name: "Memories Forever",
    description: "A beautiful way to celebrate memories together.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85",
    colors: ["#B9A5C9", "#EDE6F3", "#7F698E"],
  },
  {
    id: "the-last-dance",
    name: "The Last Dance",
    description: "An evening filled with music and memories.",
    image:
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=900&q=85",
    colors: ["#283148", "#C3A26E", "#EEE4D4"],
  },
  {
    id: "golden-memories",
    name: "Golden Memories",
    description: "Warm tones for unforgettable moments.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85",
    colors: ["#C4A06C", "#F2E7D3", "#8B7355"],
  },
  {
    id: "new-beginnings",
    name: "New Beginnings",
    description: "Celebrate endings that become new beginnings.",
    image:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85",
    colors: ["#A6B29A", "#E7ECE3", "#72816B"],
  },
  {
    id: "modern-farewell",
    name: "Modern Farewell",
    description: "Contemporary style for a special gathering.",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85",
    colors: ["#282828", "#D2B98D", "#EFE9E0"],
  },
  {
    id: "soft-goodbye",
    name: "Soft Goodbye",
    description: "Simple, sentimental and full of warmth.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85",
    colors: ["#C6A6AA", "#F3E7E8", "#8D777C"],
  },
];

function Farewell() {
  return (
    <OccasionGallery
      occasion="farewell"
      eyebrow="SOME GOODBYES BECOME MEMORIES"
      title="One chapter ends. Another begins."
      subtitle="Farewell"
      description="Bring everyone together for a heartfelt celebration of memories, friendship and new beginnings."
      heroImage="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1800&q=90"
      accent="#A99ABF"
      themes={themes}
    />
  );
}

export default Farewell;