
import InvitationCreator from "./InvitationCreator";

const designs = [
  ["Champagne Gold", "#efe2cc", "#564431", "#c7a15e"],
  ["Golden Hour", "#8c7046", "#fff1d8", "#e0bd7a"],
  ["Luxury Ivory", "#f6f0e5", "#4b4035", "#b79a68"],
  ["Dark Gold", "#25201b", "#f2e4ca", "#c7a45d"],
  ["Pearl Shine", "#e8e3db", "#574a3b", "#b9a78b"],
  ["Honey Luxe", "#d8b978", "#3d3021", "#f1dfbd"],
  ["Mocha Gold", "#574337", "#f2e4d0", "#c5a36c"],
  ["Soft Champagne", "#eadbc6", "#514438", "#b69a70"],
  ["Luxury Black", "#151515", "#f6e9d2", "#d0ae6e"],
  ["Bronze", "#7b5c3b", "#f6ead8", "#c9a16b"],
  ["Golden Rose", "#e8d6c9", "#62483d", "#c49a75"],
  ["Royal Champagne", "#44352a", "#f3e7d4", "#c8a665"],
  ["Antique Luxe", "#e4d6bd", "#4b3e30", "#a88b60"],
  ["Silk Gold", "#f2e9db", "#57473a", "#bda16f"],
  ["Signature Luxury", "#312b25", "#f5ead8", "#d2b16d"],
];

function GoldenMoments() {
  return (
    <InvitationCreator
      occasion="Wedding"
      collection="Golden Moments"
      designs={designs}
      defaultMessage="We invite you to be part of a beautiful celebration filled with love, joy and golden memories."
    />
  );
}

export default GoldenMoments;
