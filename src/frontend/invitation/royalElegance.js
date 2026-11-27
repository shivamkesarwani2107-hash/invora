import InvitationCreator from "./InvitationCreator";

const designs = [
  ["Royal Burgundy", "#461c2b", "#f8ead8", "#c7a260"],
  ["Midnight Gold", "#171a28", "#f4e8ce", "#d4af65"],
  ["Velvet Rose", "#642f42", "#fff0e8", "#d9a38f"],
  ["Emerald Palace", "#173e35", "#f3ead7", "#b7a36b"],
  ["Ivory Crown", "#f6f0e6", "#49382d", "#a98a56"],
  ["Black Tie", "#171717", "#f7f2e8", "#c6a56a"],
  ["Wine Romance", "#752d42", "#faeee3", "#d6ad82"],
  ["Royal Blue", "#202f50", "#f6ebd6", "#c4a96a"],
  ["Classic Maroon", "#641e32", "#f5e8d3", "#c8a36b"],
  ["Pearl Luxury", "#eee6d8", "#574337", "#aa8751"],
  ["Antique Gold", "#75603c", "#fff2da", "#d3b36d"],
  ["Rosewood", "#592e35", "#f7e9e0", "#d1a37f"],
  ["Imperial", "#30253e", "#f5e9d8", "#bfa168"],
  ["Champagne", "#e9d9c5", "#48362b", "#b38c54"],
  ["Grand Heritage", "#39202c", "#f8ead5", "#d0ae6c"],
];

function RoyalElegance() {
  return (
    <InvitationCreator
      occasion="Wedding"
      collection="Royal Elegance"
      designs={designs}
      defaultMessage="Together with our families, we invite you to celebrate the beginning of our forever."
    />
  );
}

export default RoyalElegance;