
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";

/* ================================
   OCCASION CONFIGURATION
================================ */

const occasionConfig = {
  wedding: {
    title: "Wedding",
    eyebrow: "WITH BLESSINGS & HONOUR",
    intro: "Together with our families",
    names: [
      { key: "person1", label: "Bride's name", placeholder: "Bride's name" },
      { key: "person2", label: "Groom's name", placeholder: "Groom's name" },
    ],
    extraFields: [
      { key: "family1", label: "Bride's family", placeholder: "Bride's parents / family names" },
      { key: "family2", label: "Groom's family", placeholder: "Groom's parents / family names" },
    ],
    defaultMessage:
      "Together with our families, we invite you to celebrate the beginning of our forever.",
    previewConnector: "&",
    eventLabel: "Wedding Celebration",
  },

  "baby-shower": {
    title: "Baby Shower",
    eyebrow: "A LITTLE MIRACLE IS ON THE WAY",
    intro: "With love and happiness",
    names: [
      { key: "parent1", label: "Parent's name", placeholder: "Parent / mother's name" },
      { key: "parent2", label: "Partner's name (optional)", placeholder: "Partner's name" },
    ],
    extraFields: [
      { key: "babyName", label: "Baby's name (optional)", placeholder: "Baby's name" },
      { key: "family", label: "Hosted by", placeholder: "Family / host names" },
    ],
    defaultMessage:
      "Join us as we celebrate the little miracle soon to fill our lives with love and joy.",
    previewConnector: "&",
    eventLabel: "Baby Shower",
  },

  birthday: {
    title: "Birthday",
    eyebrow: "A DAY THAT IS ALL YOURS",
    intro: "Let's celebrate together",
    names: [
      { key: "person1", label: "Birthday person's name", placeholder: "Name of birthday person" },
    ],
    extraFields: [
      { key: "age", label: "Age (optional)", placeholder: "Turning 18, 21, 25..." },
      { key: "host", label: "Hosted by (optional)", placeholder: "Host's name" },
    ],
    defaultMessage:
      "Join us for a day filled with laughter, love, unforgettable memories and celebration.",
    previewConnector: "",
    eventLabel: "Birthday Celebration",
  },

  anniversary: {
    title: "Anniversary",
    eyebrow: "CELEBRATING A LOVE THAT LASTS",
    intro: "Celebrating together",
    names: [
      { key: "person1", label: "Partner 1", placeholder: "First name" },
      { key: "person2", label: "Partner 2", placeholder: "Second name" },
    ],
    extraFields: [
      { key: "years", label: "Years together", placeholder: "25 years, 10 years..." },
      { key: "host", label: "Hosted by (optional)", placeholder: "Family / host names" },
    ],
    defaultMessage:
      "Join us as we celebrate years of love, beautiful memories and a lifetime of togetherness.",
    previewConnector: "&",
    eventLabel: "Anniversary Celebration",
  },

  haldi: {
    title: "Haldi",
    eyebrow: "A LITTLE SUNSHINE",
    intro: "With love from our families",
    names: [
      { key: "person1", label: "Bride / Groom name", placeholder: "Celebrating..." },
    ],
    extraFields: [
      { key: "family", label: "Family name", placeholder: "Family name" },
      { key: "dressCode", label: "Dress code (optional)", placeholder: "Yellow / Traditional..." },
    ],
    defaultMessage:
      "Join us for a beautiful day filled with sunshine, turmeric, laughter and traditions.",
    previewConnector: "",
    eventLabel: "Haldi Ceremony",
  },

  mehndi: {
    title: "Mehndi",
    eyebrow: "COLOURS OF CELEBRATION",
    intro: "A celebration of traditions",
    names: [
      { key: "person1", label: "Bride's name", placeholder: "Bride's name" },
    ],
    extraFields: [
      { key: "family", label: "Family name", placeholder: "Family name" },
      { key: "dressCode", label: "Dress code (optional)", placeholder: "Green / Traditional..." },
    ],
    defaultMessage:
      "Join us for an evening of beautiful henna, music, laughter and unforgettable memories.",
    previewConnector: "",
    eventLabel: "Mehndi Celebration",
  },

  sangeet: {
    title: "Sangeet",
    eyebrow: "LET THE MUSIC BEGIN",
    intro: "Together with our loved ones",
    names: [
      { key: "person1", label: "Bride's name", placeholder: "Bride's name" },
      { key: "person2", label: "Groom's name", placeholder: "Groom's name" },
    ],
    extraFields: [
      { key: "family", label: "Family name", placeholder: "Family names" },
      { key: "dressCode", label: "Dress code (optional)", placeholder: "Party attire..." },
    ],
    defaultMessage:
      "Get ready for an evening of music, dance, laughter and celebration. Your presence will make it even more special.",
    previewConnector: "&",
    eventLabel: "Sangeet Night",
  },

  reception: {
    title: "Reception",
    eyebrow: "AN ELEGANT EVENING",
    intro: "Together with our families",
    names: [
      { key: "person1", label: "Bride's name", placeholder: "Bride's name" },
      { key: "person2", label: "Groom's name", placeholder: "Groom's name" },
    ],
    extraFields: [
      { key: "family1", label: "Bride's family", placeholder: "Bride's family" },
      { key: "family2", label: "Groom's family", placeholder: "Groom's family" },
    ],
    defaultMessage:
      "We request the pleasure of your company as we celebrate a beautiful new beginning.",
    previewConnector: "&",
    eventLabel: "Wedding Reception",
  },

  engagement: {
    title: "Engagement",
    eyebrow: "A PROMISE OF FOREVER",
    intro: "Together with our families",
    names: [
      { key: "person1", label: "Partner 1", placeholder: "First name" },
      { key: "person2", label: "Partner 2", placeholder: "Second name" },
    ],
    extraFields: [
      { key: "family1", label: "Family 1", placeholder: "Family names" },
      { key: "family2", label: "Family 2", placeholder: "Family names" },
    ],
    defaultMessage:
      "Join us as we celebrate the beautiful beginning of our journey together.",
    previewConnector: "&",
    eventLabel: "Engagement Ceremony",
  },

  graduation: {
    title: "Graduation",
    eyebrow: "A MILESTONE WORTH CELEBRATING",
    intro: "With pride and happiness",
    names: [
      { key: "person1", label: "Graduate's name", placeholder: "Graduate's name" },
    ],
    extraFields: [
      { key: "degree", label: "Degree / achievement", placeholder: "Degree or achievement" },
      { key: "school", label: "College / university", placeholder: "Institution name" },
    ],
    defaultMessage:
      "Join us in celebrating years of dedication, hard work, achievements and a new chapter ahead.",
    previewConnector: "",
    eventLabel: "Graduation Celebration",
  },

  farewell: {
    title: "Farewell",
    eyebrow: "SOME GOODBYES BECOME MEMORIES",
    intro: "Together, let's celebrate",
    names: [
      { key: "person1", label: "Person's name", placeholder: "Name of person" },
    ],
    extraFields: [
      { key: "organization", label: "College / Company", placeholder: "Organization name" },
      { key: "host", label: "Hosted by", placeholder: "Host / team name" },
    ],
    defaultMessage:
      "Let's gather to celebrate memories, friendships and the exciting journeys that lie ahead.",
    previewConnector: "",
    eventLabel: "Farewell Celebration",
  },

  housewarming: {
    title: "Housewarming",
    eyebrow: "A NEW HOME. A NEW BEGINNING.",
    intro: "With blessings and gratitude",
    names: [
      { key: "person1", label: "Host name", placeholder: "Your name" },
      { key: "person2", label: "Family name (optional)", placeholder: "Family name" },
    ],
    extraFields: [
      { key: "homeName", label: "Home name (optional)", placeholder: "Home name" },
      { key: "host", label: "Hosted by", placeholder: "Family name" },
    ],
    defaultMessage:
      "With joy in our hearts, we invite you to bless our new home and celebrate this beautiful beginning with us.",
    previewConnector: "",
    eventLabel: "Housewarming Ceremony",
  },
};

/* ================================
   OCCASION DESIGN PALETTES
================================ */

const occasionDesigns = {
  wedding: [
    ["Royal Burgundy", "#461c2b", "#f8ead8", "#c7a260"],
    ["Midnight Gold", "#171a28", "#f4e8ce", "#d4af65"],
    ["Velvet Rose", "#642f42", "#fff0e8", "#d9a38f"],
    ["Emerald Palace", "#173e35", "#f3ead7", "#b7a36b"],
    ["Ivory Crown", "#f6f0e6", "#49382d", "#a98a56"],
    ["Black Tie", "#171717", "#f7f2e8", "#c6a56a"],
  ],

  "baby-shower": [
    ["Little Clouds", "#D9E6ED", "#4B6170", "#B6C9D8"],
    ["Blush & Bloom", "#E8C4CA", "#5D3D45", "#C6A3AD"],
    ["Neutral Dreams", "#D8C8B5", "#5B4938", "#AA947B"],
    ["Little Sunshine", "#E8C66A", "#5A481B", "#C9A84C"],
    ["Sage & Sweet", "#A6B29A", "#354333", "#71816A"],
    ["Storybook", "#D7C7E5", "#4D3A5C", "#B7A1C8"],
  ],

  birthday: [
    ["Birthday Dream", "#E8B4C8", "#633F51", "#C8A2C8"],
    ["Golden Celebration", "#C5A46D", "#57452D", "#8B7355"],
    ["Modern Party", "#222222", "#F6F2EC", "#D9C6A5"],
    ["Floral Birthday", "#D8B6A1", "#514033", "#8E9A78"],
    ["Midnight", "#25213B", "#E8DCCB", "#C6A56B"],
    ["Minimal", "#E9E4DC", "#51463B", "#B5A795"],
  ],

  anniversary: [
    ["Timeless Love", "#8B5E65", "#F6EFE9", "#E8D6CA"],
    ["Rose Gold", "#C58A83", "#5A3937", "#F0D8D1"],
    ["Eternal Romance", "#B78C94", "#5C3D45", "#F3E6E7"],
    ["Classic Elegance", "#B49A73", "#51412F", "#F4EBD9"],
    ["Simply Us", "#D9D2C8", "#51463B", "#988C7D"],
    ["Garden Love", "#7F9277", "#354234", "#E8EBDD"],
  ],

  haldi: [
    ["Sunshine", "#F5D96B", "#674C19", "#FFF4C7"],
    ["Marigold Magic", "#D89A29", "#573B16", "#FFF5DC"],
    ["Lemon Garden", "#F9EDAA", "#4F5B32", "#D6BD50"],
    ["Traditional Haldi", "#D9A52E", "#5B431A", "#FFF5D9"],
    ["Mango Mood", "#E9B448", "#603F20", "#FFEDB7"],
    ["Golden Glow", "#B98927", "#5A4219", "#FFF3D7"],
  ],

  mehndi: [
    ["Mehndi Green", "#244C3B", "#F5EAD6", "#C7A66A"],
    ["Henna Heritage", "#57352B", "#F4E5CF", "#C48B58"],
    ["Emerald Celebration", "#123F36", "#F5EAD7", "#A7BD91"],
    ["Earthy Mehndi", "#A88B68", "#30251C", "#E8D2AD"],
    ["Olive Garden", "#626B43", "#F8EEDC", "#C7AE78"],
    ["Sage Mehndi", "#D9DFCE", "#435342", "#98A780"],
  ],

  sangeet: [
    ["Dance Floor", "#30213F", "#F7E7D0", "#D4AC6B"],
    ["Royal Night", "#172A44", "#F4EBD7", "#C6A96B"],
    ["Bollywood Glow", "#8C3D50", "#FFEBD8", "#E4B15E"],
    ["Golden Beats", "#7A5421", "#FFF2D9", "#E1BB64"],
    ["Velvet Celebration", "#412538", "#F7E9DE", "#B88A9B"],
    ["Midnight Music", "#171A28", "#F3E9D6", "#C5A46D"],
  ],

  reception: [
    ["Grand Reception", "#30253E", "#F5E9D8", "#BFA168"],
    ["Champagne", "#E9D9C5", "#48362B", "#B38C54"],
    ["Black Tie", "#171717", "#F7F2E8", "#C6A56A"],
    ["Ivory Elegance", "#F6F0E6", "#49382D", "#A98A56"],
    ["Royal Blue", "#202F50", "#F6EBD6", "#C4A96A"],
    ["Rosewood", "#592E35", "#F7E9E0", "#D1A37F"],
  ],

  engagement: [
    ["Diamond Promise", "#C5B18C", "#493A2B", "#F6F0E3"],
    ["Blush Romance", "#D6A5AA", "#60434A", "#F6E9EA"],
    ["Royal Promise", "#4E354D", "#F3E9D9", "#D5B57D"],
    ["Garden Romance", "#829276", "#344331", "#E9EDE2"],
    ["Modern Couple", "#292929", "#F5F2EC", "#D8C7A9"],
    ["Eternal Promise", "#AA8286", "#F3E5E4", "#765D62"],
  ],

  graduation: [
    ["Golden Achievement", "#C5A56B", "#59452B", "#F2E8D2"],
    ["The Next Chapter", "#24344D", "#F5F0E8", "#D6C6A1"],
    ["Classic Graduate", "#253D35", "#E6E0D2", "#C0A878"],
    ["Minimal Success", "#D9D5CE", "#50473E", "#A69D91"],
    ["Celebrate", "#D4A55E", "#59431D", "#F3E7C8"],
    ["Future Bound", "#7187A4", "#314C68", "#E6ECF2"],
  ],

  farewell: [
    ["Memories Forever", "#B9A5C9", "#4D3D59", "#EDE6F3"],
    ["The Last Dance", "#283148", "#EEE4D4", "#C3A26E"],
    ["Golden Memories", "#C4A06C", "#59432B", "#F2E7D3"],
    ["New Beginnings", "#A6B29A", "#3B4937", "#E7ECE3"],
    ["Modern Farewell", "#282828", "#EFE9E0", "#D2B98D"],
    ["Soft Goodbye", "#C6A6AA", "#5D4146", "#F3E7E8"],
  ],

  housewarming: [
    ["Warm Welcome", "#A77B52", "#FFF1DF", "#D9B989"],
    ["Olive Home", "#626B43", "#F8EEDC", "#C7AE78"],
    ["New Beginnings", "#D8C8B5", "#5B4938", "#AA947B"],
    ["Ivory Home", "#F6F0E6", "#49382D", "#A98A56"],
    ["Garden House", "#7F9277", "#354234", "#E8EBDD"],
    ["Golden Home", "#C5A46D", "#57452D", "#F4E8CC"],
  ],
};

/* ================================
   MAIN COMPONENT
================================ */

function InvitationCreator({
  occasion: occasionProp,
  collection: collectionProp,
  designs: propDesigns,
  defaultMessage,
}) {
  const { occasionId, templateId } = useParams();

  const rawOccasion = occasionProp || occasionId || "wedding";

  const occasion = rawOccasion
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "-");

  const config = occasionConfig[occasion] || occasionConfig.wedding;

  const collection = collectionProp || templateId || "Classic Design";

  const availableDesigns =
    propDesigns && propDesigns.length > 0
      ? propDesigns
      : occasionDesigns[occasion] || occasionDesigns.wedding;

  const [selectedDesign, setSelectedDesign] = useState(0);

  const initialDetails = {};

  config.names.forEach((field) => {
    initialDetails[field.key] = "";
  });

  config.extraFields.forEach((field) => {
    initialDetails[field.key] = "";
  });

  initialDetails.date = "";
  initialDetails.time = "";
  initialDetails.venue = "";
  initialDetails.address = "";
  initialDetails.message = defaultMessage || config.defaultMessage;

  const [details, setDetails] = useState(initialDetails);

  const currentDesign =
    availableDesigns[selectedDesign] || availableDesigns[0];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const occasionTitle = config.title;

  const formatDate = (date) => {
    if (!date) return "Event Date";

    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const inputClass =
    "w-full border border-[#ddd2c3] bg-white px-4 py-3 rounded-xl outline-none focus:border-[#b89a76] transition";

  const fieldValue = (key, fallback = "") => details[key] || fallback;

  return (
    <div className="min-h-screen bg-[#f6f1e9] text-[#41352c]">

      {/* HEADER */}
      <header className="flex justify-between items-center px-5 md:px-10 py-5 border-b border-[#e6dccc]">
        <Link to="/" className="text-3xl font-serif">
          invora<span className="text-[#b89a76">.</span>
        </Link>

        <Link
          to="/templates"
          className="text-sm text-[#8a7255] hover:text-[#4a392b]"
        >
          ← Back to templates
        </Link>
      </header>

      {/* INTRO */}
      <section className="text-center px-5 py-12">
        <p className="uppercase tracking-[4px] text-xs text-[#a68a64]">
          INVORA INVITATION STUDIO
        </p>

        <h1 className="text-4xl md:text-6xl font-serif mt-4">
          Create your invitation
        </h1>

        <p className="text-[#8c8073] mt-3">
          Personalise every detail of your celebration.
        </p>

        <p className="text-[#b09270] mt-4 tracking-wide">
          {collection.replace(/-/g, " ")}
        </p>

        <p className="mt-3 text-sm uppercase tracking-[2px]">
          {config.title}
        </p>
      </section>

      {/* DESIGN SELECTOR */}
      <section className="max-w-7xl mx-auto px-5 pb-12">
        <h2 className="text-2xl font-serif mb-5">
          Choose your design
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {availableDesigns.map((design, index) => (
            <button
              type="button"
              key={index}
              onClick={() => setSelectedDesign(index)}
              className={`rounded-2xl overflow-hidden border-2 text-left transition-all ${
                selectedDesign === index
                  ? "border-[#b89a76] shadow-lg scale-[1.02]"
                  : "border-transparent hover:border-[#c9b69a]"
              }`}
            >
              <div
                className="h-36 p-4 flex flex-col items-center justify-center text-center"
                style={{
                  backgroundColor: design[1],
                  color: design[2],
                }}
              >
                <span
                  className="text-[10px] tracking-[3px]"
                  style={{ color: design[3] }}
                >
                  {config.title.toUpperCase()}
                </span>

                <span className="font-serif text-xl mt-3">
                  {details[config.names[0]?.key] ||
                    config.names[0]?.placeholder}
                </span>

                {config.names.length > 1 && (
                  <>
                    <span
                      className="my-1"
                      style={{ color: design[3] }}
                    >
                      {config.previewConnector}
                    </span>

                    <span className="font-serif text-xl">
                      {details[config.names[1]?.key] ||
                        config.names[1]?.placeholder}
                    </span>
                  </>
                )}
              </div>

              <div className="bg-white px-3 py-3">
                <p className="text-sm font-medium">{design[0]}</p>

                <p className="text-xs text-[#938576] mt-1">
                  {selectedDesign === index
                    ? "✓ Selected"
                    : "Select design"}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* MAIN EDITOR */}
      <main className="max-w-7xl mx-auto px-5 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* DETAILS FORM */}
          <section className="bg-white rounded-3xl p-5 md:p-8 shadow-sm">
            <h2 className="text-3xl font-serif">
              Your details
            </h2>

            <p className="text-sm text-[#938576] mt-2 mb-7">
              Enter your details to personalise the invitation.
            </p>

            {/* OCCASION-SPECIFIC NAME FIELDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {config.names.map((field) => (
                <div key={field.key}>
                  <label className="text-sm block mb-2">
                    {field.label}
                  </label>

                  <input
                    name={field.key}
                    value={details[field.key] || ""}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>

            {/* EVENT DATE */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
              <div>
                <label className="text-sm block mb-2">
                  Event date
                </label>

                <input
                  type="date"
                  name="date"
                  value={details.date}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="text-sm block mb-2">
                  Event time
                </label>

                <input
                  type="time"
                  name="time"
                  value={details.time}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            {/* VENUE */}
            <div className="mt-5">
              <label className="text-sm block mb-2">
                Venue name
              </label>

              <input
                name="venue"
                value={details.venue}
                onChange={handleChange}
                placeholder="Event venue"
                className={inputClass}
              />
            </div>

            {/* ADDRESS */}
            <div className="mt-5">
              <label className="text-sm block mb-2">
                Venue address
              </label>

              <textarea
                name="address"
                value={details.address}
                onChange={handleChange}
                placeholder="Complete venue address"
                rows={3}
                className={inputClass}
              />
            </div>

            {/* OCCASION-SPECIFIC EXTRA FIELDS */}
            {config.extraFields.map((field) => (
              <div className="mt-5" key={field.key}>
                <label className="text-sm block mb-2">
                  {field.label}
                </label>

                <input
                  name={field.key}
                  value={details[field.key] || ""}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className={inputClass}
                />
              </div>
            ))}

            {/* MESSAGE */}
            <div className="mt-5">
              <label className="text-sm block mb-2">
                Invitation message
              </label>

              <textarea
                name="message"
                value={details.message}
                onChange={handleChange}
                rows={5}
                className={inputClass}
              />
            </div>
          </section>

          {/* LIVE PREVIEW */}
          <section className="lg:sticky lg:top-5">
            <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
              <h2 className="text-2xl font-serif">
                Live preview
              </h2>

              <span className="text-xs tracking-widest text-[#a68a64]">
                {currentDesign[0].toUpperCase()}
              </span>
            </div>

            <div
              className="rounded-3xl p-3 md:p-5 shadow-xl"
              style={{ backgroundColor: currentDesign[1] }}
            >
              <div
                className="border rounded-2xl min-h-[650px] p-6 md:p-10 flex flex-col items-center text-center justify-center"
                style={{
                  borderColor: currentDesign[3],
                  color: currentDesign[2],
                }}
              >
                <p
                  className="text-[10px] md:text-xs tracking-[4px] uppercase"
                  style={{ color: currentDesign[3] }}
                >
                  {config.eyebrow}
                </p>

                <h2 className="font-serif text-3xl md:text-4xl mt-7">
                  {currentDesign[0]}
                </h2>

                <p className="uppercase tracking-[2px] text-xs mt-10">
                  {config.intro}
                </p>

                {/* DYNAMIC PEOPLE */}
                {config.names.map((field, index) => (
                  <React.Fragment key={field.key}>
                    <h1 className="font-serif text-4xl md:text-5xl mt-8 break-words">
                      {details[field.key] || field.placeholder}
                    </h1>

                    {index < config.names.length - 1 && (
                      <span
                        className="font-serif text-4xl my-2"
                        style={{ color: currentDesign[3] }}
                      >
                        {config.previewConnector}
                      </span>
                    )}
                  </React.Fragment>
                ))}

                <div
                  className="w-20 border-t my-10"
                  style={{ borderColor: currentDesign[3] }}
                />

                <p className="leading-7 max-w-sm">
                  {details.message}
                </p>

                <p className="uppercase tracking-[2px] text-xs mt-10">
                  You are invited to celebrate
                </p>

                <p className="font-serif text-2xl mt-4">
                  {config.eventLabel}
                </p>

                {/* OPTIONAL OCCASION DETAILS */}
                {occasion === "birthday" && details.age && (
                  <p className="font-serif text-xl mt-3">
                    Celebrating {details.age}
                  </p>
                )}

                {occasion === "anniversary" && details.years && (
                  <p className="font-serif text-xl mt-3">
                    {details.years} of togetherness
                  </p>
                )}

                {occasion === "graduation" && details.degree && (
                  <p className="mt-3">
                    {details.degree}
                  </p>
                )}

                {occasion === "graduation" && details.school && (
                  <p className="mt-2 text-sm">
                    {details.school}
                  </p>
                )}

                {occasion === "baby-shower" && details.babyName && (
                  <p className="font-serif text-xl mt-3">
                    Welcoming {details.babyName}
                  </p>
                )}

                {occasion === "housewarming" && details.homeName && (
                  <p className="font-serif text-xl mt-3">
                    {details.homeName}
                  </p>
                )}

                {details.date && (
                  <p className="font-serif text-xl mt-8">
                    {formatDate(details.date)}
                  </p>
                )}

                {details.time && (
                  <p className="mt-2">{details.time}</p>
                )}

                <p className="font-serif text-xl mt-8">
                  {details.venue || "Your Celebration Venue"}
                </p>

                {details.address && (
                  <p className="text-sm mt-3 max-w-xs">
                    {details.address}
                  </p>
                )}

                {/* ADDITIONAL DETAILS */}
                {config.extraFields.map((field) => {
                  const value = details[field.key];

                  if (!value) return null;

                  return (
                    <p key={field.key} className="mt-5 text-sm">
                      {value}
                    </p>
                  );
                })}

                <p
                  className="uppercase tracking-[2px] text-xs mt-10"
                  style={{ color: currentDesign[3] }}
                >
                  Your presence will make our celebration special
                </p>
              </div>
            </div>

            {/* PRINT */}
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full mt-5 py-4 rounded-full bg-[#403126] text-white hover:bg-[#725b42] transition"
            >
              Print invitation
            </button>
          </section>
        </div>
      </main>
    </div>
  );
}

export default InvitationCreator;
