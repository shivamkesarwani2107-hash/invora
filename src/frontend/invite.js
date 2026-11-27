import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const occasionOptions = [
  "Wedding",
  "Engagement",
  "Haldi",
  "Mehndi",
  "Sangeet",
  "Reception",
  "Birthday",
  "Anniversary",
  "Baby Shower",
  "Housewarming",
  "Graduation",
  "Farewell",
  "Other",
];

const occasionFields = {
  Wedding: [
    {
      name: "brideName",
      label: "Bride's name",
      placeholder: "Enter bride's name",
      required: true,
    },
    {
      name: "groomName",
      label: "Groom's name",
      placeholder: "Enter groom's name",
      required: true,
    },
    {
      name: "brideFamily",
      label: "Bride's family",
      placeholder: "Bride's parents / family names",
    },
    {
      name: "groomFamily",
      label: "Groom's family",
      placeholder: "Groom's parents / family names",
    },
  ],

  Engagement: [
    {
      name: "partnerOne",
      label: "First person's name",
      placeholder: "Enter name",
      required: true,
    },
    {
      name: "partnerTwo",
      label: "Second person's name",
      placeholder: "Enter name",
      required: true,
    },
    {
      name: "familyDetails",
      label: "Family details",
      placeholder: "Family names (optional)",
    },
  ],

  Haldi: [
    {
      name: "brideName",
      label: "Bride's name",
      placeholder: "Enter bride's name",
      required: true,
    },
    {
      name: "groomName",
      label: "Groom's name",
      placeholder: "Enter groom's name",
      required: true,
    },
    {
      name: "hostName",
      label: "Hosted by",
      placeholder: "Family / host name",
    },
  ],

  Mehndi: [
    {
      name: "brideName",
      label: "Bride's name",
      placeholder: "Enter bride's name",
      required: true,
    },
    {
      name: "groomName",
      label: "Groom's name",
      placeholder: "Enter groom's name",
    },
    {
      name: "hostName",
      label: "Hosted by",
      placeholder: "Family / host name",
    },
  ],

  Sangeet: [
    {
      name: "brideName",
      label: "Bride's name",
      placeholder: "Enter bride's name",
      required: true,
    },
    {
      name: "groomName",
      label: "Groom's name",
      placeholder: "Enter groom's name",
      required: true,
    },
    {
      name: "hostName",
      label: "Hosted by",
      placeholder: "Family name",
    },
  ],

  Reception: [
    {
      name: "brideName",
      label: "Bride's name",
      placeholder: "Enter bride's name",
      required: true,
    },
    {
      name: "groomName",
      label: "Groom's name",
      placeholder: "Enter groom's name",
      required: true,
    },
    {
      name: "hostName",
      label: "Hosted by",
      placeholder: "Family name",
    },
  ],

  Birthday: [
    {
      name: "celebrantName",
      label: "Birthday person's name",
      placeholder: "Who's birthday are we celebrating?",
      required: true,
    },
    {
      name: "age",
      label: "Age (optional)",
      placeholder: "e.g. 21",
    },
    {
      name: "hostName",
      label: "Hosted by",
      placeholder: "Host / family name",
    },
  ],

  Anniversary: [
    {
      name: "partnerOne",
      label: "First person's name",
      placeholder: "Enter name",
      required: true,
    },
    {
      name: "partnerTwo",
      label: "Second person's name",
      placeholder: "Enter name",
      required: true,
    },
    {
      name: "anniversaryYears",
      label: "Years together (optional)",
      placeholder: "e.g. 25 years",
    },
    {
      name: "hostName",
      label: "Hosted by",
      placeholder: "Host / family name",
    },
  ],

  "Baby Shower": [
    {
      name: "parentOne",
      label: "Parent-to-be",
      placeholder: "Enter name",
      required: true,
    },
    {
      name: "parentTwo",
      label: "Partner's name (optional)",
      placeholder: "Enter name",
    },
    {
      name: "hostName",
      label: "Hosted by",
      placeholder: "Host / family name",
    },
  ],

  Housewarming: [
    {
      name: "familyName",
      label: "Family / homeowner's name",
      placeholder: "e.g. The Sharma Family",
      required: true,
    },
    {
      name: "homeName",
      label: "Home name (optional)",
      placeholder: "e.g. Our New Home",
    },
    {
      name: "hostName",
      label: "Hosted by",
      placeholder: "Family name",
    },
  ],

  Graduation: [
    {
      name: "graduateName",
      label: "Graduate's name",
      placeholder: "Enter graduate's name",
      required: true,
    },
    {
      name: "degree",
      label: "Degree / Course",
      placeholder: "e.g. B.Com, B.Tech, MBA",
    },
    {
      name: "institution",
      label: "College / University",
      placeholder: "Enter institution name",
    },
    {
      name: "hostName",
      label: "Hosted by",
      placeholder: "Host / family name",
    },
  ],

  Farewell: [
    {
      name: "honoreeName",
      label: "Person being celebrated",
      placeholder: "Enter name",
      required: true,
    },
    {
      name: "organization",
      label: "College / Company / Organization",
      placeholder: "Enter organization name",
    },
    {
      name: "hostName",
      label: "Hosted by",
      placeholder: "Host / team name",
    },
  ],

  Other: [
    {
      name: "honoreeName",
      label: "Person / event name",
      placeholder: "Enter name",
      required: true,
    },
    {
      name: "hostName",
      label: "Hosted by",
      placeholder: "Host name",
    },
  ],
};

const initialFormData = {
  brideName: "",
  groomName: "",
  partnerOne: "",
  partnerTwo: "",
  celebrantName: "",
  age: "",
  parentOne: "",
  parentTwo: "",
  familyName: "",
  homeName: "",
  graduateName: "",
  degree: "",
  institution: "",
  honoreeName: "",
  organization: "",
  brideFamily: "",
  groomFamily: "",
  familyDetails: "",
  anniversaryYears: "",
  hostName: "",
  eventDate: "",
  eventTime: "",
  venue: "",
  description: "",
  customOccasion: "",
};

const normalizeOccasion = (value = "") => {
  const normalized = value.toString().trim().toLowerCase();

  const occasionMap = {
    wedding: "Wedding",
    engagement: "Engagement",
    haldi: "Haldi",
    mehndi: "Mehndi",
    "henna ceremony": "Mehndi",
    sangeet: "Sangeet",
    reception: "Reception",
    birthday: "Birthday",
    anniversary: "Anniversary",
    "baby shower": "Baby Shower",
    babyshower: "Baby Shower",
    housewarming: "Housewarming",
    "house warming": "Housewarming",
    graduation: "Graduation",
    farewell: "Farewell",
    other: "Other",
  };

  return occasionMap[normalized] || "";
};

const Invite = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Home page se received data
  const incomingState = location.state || {};

  const initialOccasion = normalizeOccasion(
    incomingState.occasion ||
    incomingState.selectedOccasion ||
    incomingState.eventType ||
    ""
  );

  const [occasion, setOccasion] = useState(initialOccasion);
  const [customOccasion, setCustomOccasion] = useState("");
  const [formData, setFormData] = useState(initialFormData);

  // Home page se occasion change hokar aaye toh form update ho
  useEffect(() => {
    const receivedOccasion = normalizeOccasion(
      incomingState.occasion ||
      incomingState.selectedOccasion ||
      incomingState.eventType ||
      ""
    );

    if (receivedOccasion) {
      setOccasion(receivedOccasion);
    }
  }, [incomingState.occasion, incomingState.selectedOccasion, incomingState.eventType]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const finalOccasion =
      occasion === "Other" ? customOccasion.trim() : occasion;

    if (!finalOccasion) {
      alert("Please select an occasion.");
      return;
    }

    // Current occasion ke required fields validate karo
    const currentFields = occasionFields[occasion] || [];

    const missingField = currentFields.find(
      (field) =>
        field.required &&
        !formData[field.name]?.toString().trim()
    );

    if (missingField) {
      alert(`Please enter ${missingField.label}.`);
      return;
    }

    if (!formData.eventDate) {
      alert("Please select your event date.");
      return;
    }

    if (!formData.venue.trim()) {
      alert("Please enter the venue or location.");
      return;
    }

    // Final data
    const invitationData = {
      ...formData,
      occasion: finalOccasion,
      selectedOccasion: finalOccasion,
      templateId: incomingState.templateId || incomingState.themeId || "",
      templateName: incomingState.templateName || incomingState.themeName || "",
      customOccasion:
        occasion === "Other" ? customOccasion.trim() : "",
    };

    // Preview page compatibility: flat data + nested data
    navigate("/invite/preview", {
      state: {
        ...invitationData,
        invitationData,
        data: invitationData,
      },
    });
  };

  const currentFields = occasionFields[occasion] || [];

  return (
    <div className="min-h-screen bg-[#f8f6f2] text-[#27251f]">
      {/* NAVBAR */}
      <nav className="border-b border-black/5 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="text-2xl font-semibold tracking-[0.2em]"
          >
            invora<span className="text-[#b88b55]">.</span>
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-sm text-gray-500 transition hover:text-black"
          >
            ← Back
          </button>
        </div>
      </nav>

      {/* MAIN */}
      <main className="mx-auto max-w-6xl px-5 py-12 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          {/* LEFT CONTENT */}
          <div className="lg:sticky lg:top-24">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#b88b55]">
              Your celebration · Your story
            </p>

            <h1 className="max-w-xl text-4xl font-light leading-tight md:text-6xl">
              Create something
              <span className="font-serif italic text-[#b88b55]">
                {" "}beautiful.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-gray-500">
              Every celebration deserves an invitation that feels personal.
              Tell us a little about your occasion and let us create something
              special for you.
            </p>

            <div className="mt-10 overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85"
                alt="Beautiful celebration"
                className="h-[400px] w-full object-cover"
              />
            </div>

            <div className="mt-6 flex items-center gap-3">
              <div className="h-px w-12 bg-[#b88b55]" />

              <p className="text-xs tracking-[0.2em] text-gray-400">
                MADE WITH LOVE BY INVORA
              </p>
            </div>
          </div>

          {/* FORM */}
          <div className="rounded-[2rem] border border-black/5 bg-white p-6 shadow-sm md:p-10">
            <div className="mb-8">
              <p className="text-xs uppercase tracking-[0.25em] text-[#b88b55]">
                Invitation details
              </p>

              <h2 className="mt-3 text-3xl font-light">
                Tell us about your event
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Fill in the details below to begin your invitation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* OCCASION */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Occasion *
                </label>

                <select
                  name="occasion"
                  value={occasion}
                  onChange={(e) => {
                    setOccasion(e.target.value);
                  }}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-[#faf9f7] px-4 py-3 outline-none transition focus:border-[#b88b55]"
                >
                  <option value="">Select occasion</option>

                  {occasionOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* OTHER OCCASION */}
              {occasion === "Other" && (
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Your occasion *
                  </label>

                  <input
                    type="text"
                    value={customOccasion}
                    onChange={(e) => setCustomOccasion(e.target.value)}
                    placeholder="Enter your occasion"
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#faf9f7] px-4 py-3 outline-none transition focus:border-[#b88b55]"
                  />
                </div>
              )}

              {/* OCCASION-SPECIFIC FIELDS */}
              {currentFields.map((field) => (
                <div key={field.name}>
                  <label className="mb-2 block text-sm font-medium">
                    {field.label}
                    {field.required && " *"}
                  </label>

                  <input
                    type="text"
                    name={field.name}
                    value={formData[field.name] || ""}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full rounded-xl border border-gray-200 bg-[#faf9f7] px-4 py-3 outline-none transition focus:border-[#b88b55]"
                  />
                </div>
              ))}

              {/* DATE & TIME */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Event date *
                  </label>

                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    required
                    className="w-full rounded-xl border border-gray-200 bg-[#faf9f7] px-4 py-3 outline-none transition focus:border-[#b88b55]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Event time
                  </label>

                  <input
                    type="time"
                    name="eventTime"
                    value={formData.eventTime}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-gray-200 bg-[#faf9f7] px-4 py-3 outline-none transition focus:border-[#b88b55]"
                  />
                </div>
              </div>

              {/* VENUE */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Venue / Location *
                </label>

                <input
                  type="text"
                  name="venue"
                  value={formData.venue}
                  onChange={handleChange}
                  placeholder="Venue name and address"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-[#faf9f7] px-4 py-3 outline-none transition focus:border-[#b88b55]"
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Additional message
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Write a personal message for your guests..."
                  rows={4}
                  className="w-full resize-none rounded-xl border border-gray-200 bg-[#faf9f7] px-4 py-3 outline-none transition focus:border-[#b88b55]"
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="w-full rounded-xl bg-[#29251f] py-4 text-sm font-medium tracking-wide text-white transition hover:bg-[#b88b55]"
              >
                Continue to invitation →
              </button>

              <p className="text-center text-xs leading-5 text-gray-400">
                Your invitation, your style, your story.
              </p>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Invite;