import React from "react";
import { Link, useNavigate } from "react-router-dom";

function OccasionGallery({
  occasion,
  eyebrow,
  title,
  subtitle,
  description,
  heroImage,
  accent,
  themes,
}) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8f6f1] text-[#302820] overflow-hidden">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-5 md:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between rounded-full border border-white/20 bg-white/75 backdrop-blur-xl px-6 md:px-8 py-3 shadow-sm">
          <Link to="/" className="font-serif text-2xl tracking-wide">
            invora<span style={{ color: accent }}>.</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm text-[#655a4e]">
            <a href="#collection" className="hover:text-black transition">
              Collection
            </a>
            <Link to="/occasions" className="hover:text-black transition">
              Occasions
            </Link>
          </div>

          <Link
            to="/"
            className="text-xs md:text-sm border border-[#ded6ca] rounded-full px-4 py-2 hover:bg-[#302820] hover:text-white transition"
          >
            Home
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-[100px] px-4 md:px-8">
        <div className="relative max-w-[1500px] mx-auto h-[650px] md:h-[760px] overflow-hidden rounded-[30px] md:rounded-[40px]">

          <img
            src={heroImage}
            alt={occasion}
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

          <div className="relative h-full flex flex-col justify-end md:justify-center px-7 md:px-20 pb-12 md:pb-0">

            <div className="max-w-3xl text-white">
              <div className="flex items-center gap-3">
                <span
                  className="w-8 h-px"
                  style={{ background: accent }}
                />

                <p className="uppercase text-[10px] md:text-xs tracking-[5px] text-white/75">
                  {eyebrow}
                </p>
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl leading-[1.05] mt-7">
                {title}
              </h1>

              <p className="font-serif italic text-xl md:text-3xl mt-6 text-white/90">
                {subtitle}
              </p>

              <p className="max-w-xl text-sm md:text-base leading-7 text-white/70 mt-5">
                {description}
              </p>

              <a
                href="#collection"
                className="inline-flex items-center gap-4 mt-9 px-7 py-4 rounded-full text-sm bg-white text-[#302820] hover:bg-[#e8d8c2] transition duration-300"
              >
                Explore collection
                <span>↓</span>
              </a>
            </div>
          </div>

          {/* HERO LABEL */}
          <div className="hidden md:flex absolute bottom-8 right-10 items-center gap-3 text-white/60 text-xs tracking-widest">
            <span>SCROLL TO EXPLORE</span>
            <span className="w-8 h-px bg-white/50" />
          </div>
        </div>
      </section>

      {/* COLLECTION INTRO */}
      <section id="collection" className="px-6 md:px-12 pt-28 pb-14">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-end gap-8">
          <div>
            <p
              className="text-[10px] md:text-xs tracking-[5px] uppercase"
              style={{ color: accent }}
            >
              THE INVORA EDIT
            </p>

            <h2 className="font-serif text-4xl md:text-6xl leading-tight mt-5">
              Designed to be
              <br />
              <span className="italic" style={{ color: accent }}>
                remembered.
              </span>
            </h2>
          </div>

          <p className="max-w-lg md:ml-auto text-[#82786c] text-sm md:text-base leading-8">
            Every celebration has its own feeling. Discover a design that
            captures yours — made with thoughtful details, beautiful colours
            and a touch of timeless elegance.
          </p>
        </div>
      </section>

      {/* THEME GRID */}
      <section className="px-4 md:px-12 pb-28">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

          {themes.map((theme, index) => (
            <article
              key={theme.id}
              className="group cursor-pointer"
            >
              <div className="relative h-[430px] md:h-[500px] rounded-[24px] overflow-hidden bg-[#e8e0d5]">

                <img
                  src={theme.image}
                  alt={theme.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                <div className="absolute top-5 left-5 flex items-center gap-2">
                  <span className="bg-white/90 text-[#41372c] backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] tracking-widest">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="absolute top-5 right-5 flex gap-1.5">
                  {theme.colors.map((color) => (
                    <span
                      key={color}
                      className="w-4 h-4 rounded-full border border-white/30 shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7 text-white">
                  <p className="uppercase tracking-[3px] text-[9px] text-white/65">
                    {theme.category}
                  </p>

                  <h3 className="font-serif text-3xl md:text-4xl mt-3">
                    {theme.name}
                  </h3>

                  <p className="text-sm text-white/70 mt-2">
                    {theme.description}
                  </p>

                  <button
                    onClick={() =>
                      navigate(`/create/${occasion}/${theme.id}`)
                    }
                    className="w-full mt-6 flex items-center justify-between border border-white/50 rounded-full px-5 py-3.5 text-sm bg-white/10 backdrop-blur-md hover:bg-white hover:text-[#302820] transition duration-300"
                  >
                    <span>Create invitation</span>
                    <span className="text-lg">↗</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CUSTOM DESIGN SECTION */}
      <section className="px-4 md:px-12 pb-24">
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-[32px] bg-[#302820] text-white p-9 md:p-16">

          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full border border-white/10" />

          <div className="relative z-10 max-w-2xl">
            <p className="uppercase tracking-[5px] text-[10px] text-white/50">
              SOMETHING DIFFERENT IN MIND?
            </p>

            <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-tight">
              Your celebration.
              <br />
              <span className="italic text-[#c6a77d]">Your imagination.</span>
            </h2>

            <p className="text-white/60 leading-7 mt-6 max-w-lg">
              Create something unique for your special occasion with a design
              that feels completely yours.
            </p>

            <Link
              to="/invite"
              className="inline-flex items-center gap-5 mt-8 bg-white text-[#302820] px-7 py-4 rounded-full hover:bg-[#d8c4a7] transition"
            >
              Create your own
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#e8e0d5] px-6 md:px-12 py-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link to="/" className="font-serif text-2xl">
            invora<span style={{ color: accent }}>.</span>
          </Link>

          <p className="text-xs text-[#918678]">
            Designed for life's beautiful moments.
          </p>

          <Link to="/occasions" className="text-xs text-[#827565] hover:text-black">
            Explore occasions →
          </Link>
        </div>
      </footer>
    </div>
  );
}

export default OccasionGallery;