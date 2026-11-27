
import React from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

const templates = [
  {
    id: "royal-elegance",
    name: "Royal Elegance",
    category: "Classic",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "garden-romance",
    name: "Garden Romance",
    category: "Floral",
    image:
      "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "minimal-love",
    name: "Minimal Love",
    category: "Minimal",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "golden-moments",
    name: "Golden Moments",
    category: "Luxury",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "the-eternal",
    name: "The Eternal",
    category: "Elegant",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af2b9b?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "modern-muse",
    name: "Modern Muse",
    category: "Modern",
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "ivory-dreams",
    name: "Ivory Dreams",
    category: "Premium",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "mehfil",
    name: "Mehfil",
    category: "Traditional",
    image:
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "sage-soul",
    name: "Sage Soul",
    category: "Natural",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
  },
];

const InvitationTemplates = () => {
  const { occasionId } = useParams();
  const navigate = useNavigate();

  const occasion = decodeURIComponent(occasionId || "celebration");

  const occasionTitle = occasion
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const handleSelectTemplate = (template) => {
    navigate(`/create/${encodeURIComponent(occasionId)}/${template.id}`, {
      state: {
        occasion: occasionTitle,
        occasionId,
        templateId: template.id,
        templateName: template.name,
      },
    });
  };

  return (
    <div className="min-h-screen bg-[#f8f6f1] text-[#302820]">

      {/* NAVBAR */}
      <nav className="px-5 md:px-12 py-6 border-b border-[#e8e0d5]">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <Link to="/" className="font-serif text-3xl">
            invora<span className="text-[#b89a76">.</span>
          </Link>

          <button
            onClick={() => navigate("/occasions")}
            className="text-sm text-[#827565] hover:text-black transition"
          >
            ← Change occasion
          </button>

        </div>
      </nav>

      {/* HEADER */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pt-16 pb-12">

        <p className="text-xs tracking-[5px] uppercase text-[#a18460]">
          STEP 02 — CHOOSE YOUR DESIGN
        </p>

        <h1 className="font-serif text-5xl md:text-7xl mt-5">
          {occasionTitle}
          <span className="italic text-[#a18460]"> collection.</span>
        </h1>

        <p className="text-[#887d70] max-w-2xl mt-5 leading-7">
          Explore thoughtfully designed invitations for your special
          celebration. Find a design that feels like your moment.
        </p>

      </section>

      {/* TEMPLATES */}
      <section className="max-w-7xl mx-auto px-5 md:px-12 pb-24">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {templates.map((template, index) => (
            <button
              key={template.id}
              onClick={() => handleSelectTemplate(template)}
              className="text-left group"
            >

              <div className="relative overflow-hidden rounded-2xl bg-white aspect-[4/5]">

                <img
                  src={template.image}
                  alt={template.name}
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute top-5 left-5">
                  <span className="text-white/80 text-xs tracking-[3px]">
                    DESIGN 0{index + 1}
                  </span>
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-white">

                  <p className="text-xs tracking-[3px] uppercase text-white/70">
                    {template.category}
                  </p>

                  <h2 className="font-serif text-3xl mt-2">
                    {template.name}
                  </h2>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-sm">
                      Customize this design
                    </span>

                    <span className="w-10 h-10 rounded-full bg-white text-[#302820] flex items-center justify-center transition group-hover:bg-[#b89a76]">
                      ↗
                    </span>
                  </div>

                </div>

              </div>

            </button>
          ))}

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#e8e0d5] px-6 py-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">

          <Link to="/" className="font-serif text-2xl">
            invora<span className="text-[#a88b67">.</span>
          </Link>

          <p className="text-xs text-[#918678]">
            Designed for life's beautiful moments.
          </p>

        </div>
      </footer>

    </div>
  );
};

export default InvitationTemplates;
