
import InvitationCreator from "./InvitationCreator";

const designs = [
  ["Sage Soul", "#dce6dc", "#425447", "#98aa91"],
  ["Olive Earth", "#d9ddcc", "#4a4e3e", "#a0a17c"],
  ["Forest Love", "#24463a", "#f1ead9", "#a8b790"],
  ["Moss", "#d6dfd0", "#455343", "#98a98d"],
  ["Earthy Beige", "#e5d9c8", "#534638", "#b39a76"],
  ["Nature Ivory", "#f1efe5", "#505345", "#a7ad8c"],
  ["Wild Green", "#526c56", "#f4ecdd", "#b7c19a"],
  ["Soft Fern", "#e4e9df", "#4d594a", "#a3b296"],
  ["Rustic Sage", "#d9d9c8", "#505044", "#a7a17c"],
  ["Pine", "#254438", "#f1ead9", "#a6b78f"],
  ["Warm Nature", "#e8ddcd", "#5a4b3d", "#b79b77"],
  ["Meadow", "#dce4d5", "#495747", "#a5b48e"],
  ["Clay & Sage", "#d7c9b8", "#50463a", "#9ba58b"],
  ["Organic Olive", "#e1e2d4", "#4c503f", "#a5a27b"],
  ["Rooted", "#34483b", "#f1e8d6", "#a9b58e"],
];

function SageSoul() {
  return (
    <InvitationCreator
      occasion="Wedding"
      collection="Sage & Soul"
      designs={designs}
      defaultMessage="Rooted in love, growing together. We would be delighted to have you join us as we celebrate our beginning."
    />
  );
}

export default SageSoul;
