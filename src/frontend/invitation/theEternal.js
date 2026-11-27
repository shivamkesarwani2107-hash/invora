
import InvitationCreator from "./InvitationCreator";

const designs = [
  ["Timeless Cream", "#f3ede2", "#514539", "#b59a73"],
  ["Vintage Paper", "#e5d8c2", "#5c4935", "#a58b62"],
  ["Classic Brown", "#554334", "#f2e5d0", "#c0a16e"],
  ["Old Romance", "#e9dcd0", "#61483d", "#b79575"],
  ["Heirloom", "#dcd2c1", "#51463b", "#a48a66"],
  ["Classic Ivory", "#f6f0e5", "#50453b", "#b6a07c"],
  ["Vintage Rose", "#e8d8d5", "#674a4b", "#ba9292"],
  ["Sepia", "#cfc0a7", "#4d3d2d", "#a38761"],
  ["Old World", "#e4d8c5", "#554838", "#ad9670"],
  ["Heritage", "#6a5742", "#f0e3cf", "#c0a271"],
  ["Classic Sage", "#dfe4d8", "#4c5144", "#9ca285"],
  ["Romantic Letter", "#f3e7dc", "#59463c", "#bd9975"],
  ["Legacy", "#48382f", "#f4e8d5", "#bca16d"],
  ["Vintage Pearl", "#e9e1d5", "#584a3d", "#b6a184"],
  ["Eternal Grace", "#eee5d6", "#514336", "#c1a475"],
];

function TheEternal() {
  return (
    <InvitationCreator
      occasion="Wedding"
      collection="The Eternal"
      designs={designs}
      defaultMessage="Together with our families, we request the pleasure of your company as we begin a timeless journey of love."
    />
  );
}

export default TheEternal;
