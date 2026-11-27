import OccasionGallery from "./OccasionGallery";

const themes = [
  {
    id: "golden-achievement",
    name: "Golden Achievement",
    description: "Celebrate success with a golden touch.",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=85",
    colors: ["#C5A56B", "#F2E8D2", "#8C744B"],
  },
  {
    id: "modern-graduate",
    name: "The Next Chapter",
    description: "Modern design for a new beginning.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=85",
    colors: ["#24344D", "#D6C6A1", "#F5F0E8"],
  },
  {
    id: "classic-graduation",
    name: "Classic Graduate",
    description: "A traditional invitation for a proud milestone.",
    image:
      "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=900&q=85",
    colors: ["#253D35", "#E6E0D2", "#C0A878"],
  },
  {
    id: "minimal-success",
    name: "Minimal Success",
    description: "Simple, sophisticated and memorable.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85",
    colors: ["#D9D5CE", "#FFFFFF", "#A69D91"],
  },
  {
    id: "celebrate-achievement",
    name: "Celebrate",
    description: "A cheerful invitation to celebrate success.",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=85",
    colors: ["#D4A55E", "#F3E7C8", "#B57C4C"],
  },
  {
    id: "future-bound",
    name: "Future Bound",
    description: "For dreams, ambition and new journeys.",
    image:
      "https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&w=900&q=85",
    colors: ["#7187A4", "#E6ECF2", "#314C68"],
  },
];

function Graduation() {
  return (
    <OccasionGallery
      occasion="graduation"
      eyebrow="A MILESTONE WORTH CELEBRATING"
      title="The next chapter begins."
      subtitle="Graduation"
      description="Celebrate years of hard work, unforgettable memories and the beginning of something extraordinary."
      heroImage="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1800&q=90"
      accent="#B49A68"
      themes={themes}
    />
  );
}

export default Graduation;