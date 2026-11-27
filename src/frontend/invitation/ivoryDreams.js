
import InvitationCreator from "./InvitationCreator";

const designs = [
  ["Soft Ivory", "#f5f0e7", "#51473c", "#b9a17b"],
  ["Pearl", "#ece8e1", "#4d4943", "#b5a48a"],
  ["Cream Blossom", "#f0e4d8", "#604b40", "#c39d83"],
  ["Ivory Rose", "#f1e3e2", "#674d50", "#c5a0a0"],
  ["Vanilla", "#f5eddf", "#5b4b3d", "#c1a579"],
  ["Linen", "#e8e0d3", "#55483a", "#aa9675"],
  ["Moon Ivory", "#e9e7e1", "#494740", "#b0aa98"],
  ["Silk", "#f0e8e2", "#55473e", "#bda38a"],
  ["Ivory Sage", "#e8ebe4", "#4b5347", "#a2ae96"],
  ["Pale Gold", "#eee4cf", "#534637", "#c3a36b"],
  ["Cloud", "#eeeef0", "#47464d", "#a7a9b8"],
  ["Dust", "#e6ddd2", "#55463a", "#af9275"],
  ["Soft Sand", "#e9ddcc", "#554739", "#b99b73"],
  ["Blush Ivory", "#f0e2dc", "#634a43", "#c09a8b"],
  ["Dream Signature", "#f4ede3", "#4b4035", "#bda16f"],
];

function IvoryDreams() {
  return (
    <InvitationCreator
      occasion="Wedding"
      collection="Ivory Dreams"
      designs={designs}
      defaultMessage="With love and gratitude in our hearts, we invite you to join us in celebrating a day we will cherish forever."
    />
  );
}

export default IvoryDreams;
