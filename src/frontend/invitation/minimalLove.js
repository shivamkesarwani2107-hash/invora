
import InvitationCreator from "./InvitationCreator";

const designs = [
  ["Pure White", "#ffffff", "#292929", "#b8a58a"],
  ["Soft Beige", "#eee8df", "#51473c", "#b79b79"],
  ["Modern Black", "#191919", "#f5f2eb", "#bca477"],
  ["Stone Minimal", "#dedbd5", "#494640", "#a99a80"],
  ["Quiet Luxury", "#e9e3d9", "#53483e", "#c0a680"],
  ["Monochrome", "#252525", "#eeeeee", "#a7a7a7"],
  ["Soft Grey", "#e8e9e8", "#4a4a4a", "#b5b6b3"],
  ["Minimal Olive", "#e5e5d8", "#4e5142", "#999c7a"],
  ["Dusty Rose", "#eadfdd", "#594545", "#bc928f"],
  ["Sand", "#e8d8c5", "#59483a", "#b79770"],
  ["Modern Ivory", "#f5f1e8", "#3d3933", "#c3a878"],
  ["Clean Slate", "#dfe2e4", "#353a3e", "#9ba8b1"],
  ["Minimal Sage", "#e3e9e2", "#465247", "#98a797"],
  ["Soft Taupe", "#ded5cb", "#53463e", "#a99279"],
  ["Editorial", "#f4eee8", "#302c29", "#b48c62"],
];

function MinimalLove() {
  return (
    <InvitationCreator
      occasion="Wedding"
      collection="Minimal Love"
      designs={designs}
      defaultMessage="Two hearts, one beautiful journey. We would love for you to be part of our special day."
    />
  );
}

export default MinimalLove;
