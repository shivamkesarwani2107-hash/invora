
import InvitationCreator from "./InvitationCreator";

const designs = [
  ["Editorial White", "#fafafa", "#222222", "#b49a79"],
  ["Modern Taupe", "#d8d0c7", "#38312b", "#a88e71"],
  ["Urban Black", "#171717", "#f5f5f0", "#bba16e"],
  ["Modern Sage", "#dce3dc", "#3f4c43", "#97a68f"],
  ["Terracotta", "#c87f66", "#fff1df", "#e4b08a"],
  ["Midnight", "#1e2634", "#f0e8d8", "#aeb7c5"],
  ["Clay", "#c8b3a0", "#493a32", "#a27e60"],
  ["Modern Blush", "#ead9d9", "#564245", "#bd9295"],
  ["Olive Studio", "#5e6348", "#f4eddd", "#b5b48a"],
  ["Blue Hour", "#394b63", "#f1e9da", "#b1c0ce"],
  ["Modern Cream", "#f0e8dd", "#41372e", "#b8a17d"],
  ["Graphic Luxe", "#252525", "#e8dfd1", "#bd9b65"],
  ["Soft Concrete", "#e0dfdc", "#44413c", "#b3a18b"],
  ["Modern Wine", "#643b48", "#f3e7dc", "#c9a184"],
  ["Muse Signature", "#30302b", "#f5f0e5", "#c0a16e"],
];

function ModernMuse() {
  return (
    <InvitationCreator
      occasion="Wedding"
      collection="Modern Muse"
      designs={designs}
      defaultMessage="A new chapter, a beautiful beginning. Join us as we celebrate our love and the story ahead."
    />
  );
}

export default ModernMuse;
