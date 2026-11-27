
import InvitationCreator from "./InvitationCreator";

const designs = [
  ["Sage Garden", "#dfe8dc", "#3c5142", "#899e86"],
  ["Wildflower", "#f1e9dc", "#5a5143", "#b58c70"],
  ["Olive Romance", "#e7e8d8", "#46503a", "#9a9c6d"],
  ["Rose Garden", "#f3e0df", "#704f54", "#c89a9b"],
  ["Forest Bloom", "#244539", "#f1eadc", "#9caf86"],
  ["Morning Dew", "#eef2e9", "#50604d", "#a3b397"],
  ["Lavender Field", "#e8e2f0", "#564866", "#a89bc5"],
  ["Peach Blossom", "#f6e4d5", "#735344", "#d4a783"],
  ["Botanical Ivory", "#f4f0e6", "#4b5548", "#a5ad91"],
  ["Fern & Flora", "#d5e0d4", "#394b3b", "#849b83"],
  ["Blooming Meadow", "#e8eadc", "#56624a", "#a4b07c"],
  ["Petal Dreams", "#f5e6e9", "#704c5b", "#c89cab"],
  ["Rustic Green", "#dedbc9", "#4f5040", "#a6a078"],
  ["Spring Ceremony", "#f1eadf", "#635644", "#b9a184"],
  ["Garden Heirloom", "#d8e1d7", "#3e5041", "#a6b99a"],
];

function GardenRomance() {
  return (
    <InvitationCreator
      occasion="Wedding"
      collection="Garden Romance"
      designs={designs}
      defaultMessage="Our love has blossomed into something beautiful. Join us as we celebrate surrounded by family, flowers and love."
    />
  );
}

export default GardenRomance;
