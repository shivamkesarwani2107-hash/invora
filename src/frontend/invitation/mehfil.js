
import InvitationCreator from "./InvitationCreator";

const designs = [
  ["Mehfil Maroon", "#641f36", "#f5e8d4", "#c5a15e"],
  ["Mughal Green", "#164b3b", "#f5ead7", "#c1a36b"],
  ["Festive Plum", "#542c52", "#f7ead8", "#c5a16e"],
  ["Royal Turquoise", "#17616a", "#f4e9d5", "#d2b16e"],
  ["Rani Pink", "#883d61", "#f8e8db", "#d7a47e"],
  ["Saffron", "#9b582d", "#fff0d8", "#e0b768"],
  ["Nawabi Gold", "#49312c", "#f6e7d1", "#c7a46a"],
  ["Deep Purple", "#38294e", "#f1e5d3", "#bba16c"],
  ["Indian Rose", "#7a3343", "#f6e8dc", "#d0a18a"],
  ["Festive Red", "#8b252e", "#f8e8d3", "#d2a65f"],
  ["Emerald Mehfil", "#124d3d", "#f3e8d3", "#c0a16a"],
  ["Jaipur Pink", "#b66c72", "#fff0df", "#e1b58b"],
  ["Royal Indigo", "#30365b", "#f4e9d6", "#bca16e"],
  ["Wedding Heritage", "#583328", "#f4e5ce", "#c5a267"],
  ["Grand Mehfil", "#382431", "#f7e8d5", "#d0ad6a"],
];

function Mehfil() {
  return (
    <InvitationCreator
      occasion="Wedding"
      collection="Mehfil"
      designs={designs}
      defaultMessage="With the blessings of our loved ones, join us for a celebration of tradition, joy, music and togetherness."
    />
  );
}

export default Mehfil;
