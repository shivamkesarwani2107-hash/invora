
import React from "react";
import { Link } from "react-router-dom";

const occasions = [
  {
    name: "Wedding",
    subtitle: "The beginning of forever",
    path: "/wedding",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Haldi",
    subtitle: "Sunshine, laughter & love",
    path: "/haldi",
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Mehndi",
    subtitle: "A little color, a lot of love",
    path: "/mehndi",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Sangeet",
    subtitle: "Let the celebrations begin",
    path: "/sangeet",
    image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Reception",
    subtitle: "An evening to remember",
    path: "/reception",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Engagement",
    subtitle: "Two hearts, one promise",
    path: "/engagement",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Birthday",
    subtitle: "Make their day magical",
    path: "/birthday",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Anniversary",
    subtitle: "Celebrating a love that lasts",
    path: "/anniversary",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Baby Shower",
    subtitle: "A beautiful new beginning",
    path: "/baby-shower",
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Graduation",
    subtitle: "Celebrate the next chapter",
    path: "/graduation",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Farewell",
    subtitle: "Memories that stay forever",
    path: "/farewell",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=85",
  },
  {
    name: "Housewarming",
    subtitle: "Home, happiness & new memories",
    path: "/housewarming",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
  },
];

const featured = [
  {
    title: "The Royal Affair",
    type: "WEDDING COLLECTION",
    description: "A timeless invitation for a grand celebration.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85",
    link: "/templates",
  },
  {
    title: "Golden Hour",
    type: "CELEBRATION COLLECTION",
    description: "For moments filled with warmth and magic.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1400&q=85",
    link: "/templates",
  },
  {
    title: "Softly, Forever",
    type: "ROMANTIC COLLECTION",
    description: "Elegant details. Beautifully personal.",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85",
    link: "/templates",
  },
];

const Arrow = () => (
  <span className="inline-flex transition-transform duration-300 group-hover:translate-x-1">
    →
  </span>
);

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#f8f6f1] text-[#33251f]">

      {/* NAVBAR */}
      <nav className="absolute top-0 z-50 w-full border-b border-white/15 bg-[#211b19]/25 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-12 lg:px-20">
          <Link to="/" className="text-3xl font-serif tracking-wide text-white">
            invora<span className="text-[#d6b68c">.</span>
          </Link>

          <div className="hidden items-center gap-10 md:flex">
            <a
              href="#occasions"
              className="text-xs uppercase tracking-[0.2em] text-white/80 transition hover:text-white"
            >
              Celebrations
            </a>

            <a
              href="#collection"
              className="text-xs uppercase tracking-[0.2em] text-white/80 transition hover:text-white"
            >
              Collection
            </a>

            <a
              href="#experience"
              className="text-xs uppercase tracking-[0.2em] text-white/80 transition hover:text-white"
            >
              Our Story
            </a>
          </div>

          <Link
            to="/occasions"
            className="border border-white/50 px-5 py-3 text-[10px] uppercase tracking-[0.2em] text-white transition duration-300 hover:bg-white hover:text-[#34221d]"
          >
            Create invitation
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative min-h-[780px] h-[100svh] max-h-[1100px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2400&q=90"
          alt="Elegant wedding celebration"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#211916]/80 via-[#211916]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211916]/50 via-transparent to-[#211916]/20" />

        <div className="relative z-10 flex min-h-[780px] h-full flex-col justify-center px-7 pt-24 md:px-16 lg:px-24">
          <div className="max-w-4xl">
            <p className="mb-8 text-[10px] uppercase tracking-[0.45em] text-[#e4c6a1] md:text-xs">
              Invitations made meaningful
            </p>

            <h1 className="max-w-4xl font-serif text-6xl font-light leading-[1.04] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-[115px]">
              Every moment
              <br />
              deserves a
              <span className="italic text-[#e4c6a1]"> beautiful</span>
              <br />
              beginning.
            </h1>

            <p className="mt-8 max-w-lg text-sm leading-7 text-white/75 md:text-base md:leading-8">
              Thoughtfully designed invitations for life's most beautiful
              celebrations. Create something unforgettable.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link
                to="/occasions"
                className="group inline-flex items-center gap-5 bg-[#d6b68c] px-7 py-4 text-xs uppercase tracking-[0.16em] text-[#30221d] transition duration-300 hover:bg-[#ead5b7]"
              >
                Create your invitation <Arrow />
              </Link>

            </div>
          </div>

          <div className="absolute bottom-12 right-8 hidden text-[10px] tracking-[0.3em] text-white/60 md:block">
            01 — 04
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="px-6 py-28 md:px-12 md:py-36 lg:px-24">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-6 text-[10px] uppercase tracking-[0.4em] text-[#a58a68]">
              The art of celebrating
            </p>

            <h2 className="font-serif text-5xl font-light leading-tight md:text-7xl">
              Not just an invitation.
              <br />
              <span className="italic text-[#936c57]">A feeling.</span>
            </h2>
          </div>

          <div className="max-w-6xl lg:ml-auto">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-[120px_1fr] md:gap-16">
              <div className="hidden md:flex flex-col items-center">
                <span className="font-serif text-6xl font-light text-[#c2a47d]">
                  01
                </span>

                <span className="mt-5 h-28 w-px bg-[#d8c8b4]" />

                <span className="mt-5 text-[9px] tracking-[0.35em] text-[#a58a68] [writing-mode:vertical-rl]">
                  THE ART OF CELEBRATING
                </span>
              </div>

              <div className="max-w-2xl">
                <p className="font-serif text-3xl font-light leading-relaxed text-[#49362c] md:text-5xl md:leading-[1.4]">
                  A little love, a little magic, and a moment worth keeping{" "}
                  <span className="italic text-[#9a795b">forever.</span>
                </p>

                <div className="my-8 flex items-center gap-4">
                  <span className="h-px w-14 bg-[#c2a47d]" />
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#a58a68]">
                    The Invora experience
                  </span>
                </div>

                <p className="max-w-lg text-sm leading-8 text-[#77675c] md:text-base">
                  Some moments deserve more than a message. They deserve to be
                  introduced with beauty, shared with love, and remembered long
                  after the celebration ends.
                </p>

                <Link
                  to="/occasions"
                  className="group mt-8 inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.22em] text-[#49362c]"
                >
                  Discover the art of invitations
                  <span className="transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* OCCASIONS */}
      <section
        id="occasions"
        className="px-6 py-24 md:px-12 md:py-32 lg:px-24"
      >
        <div className="mx-auto max-w-[1500px]">

          {/* SECTION HEADER */}
          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-[10px] uppercase tracking-[0.4em] text-[#a58a68]">
                Celebrate every chapter
              </p>

              <h2 className="font-serif text-5xl font-light leading-tight md:text-7xl">
                Moments made
                <br />
                <span className="italic text-[#916f59]">beautiful.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-8 text-[#78685d]">
              Every celebration deserves its own personality. Discover invitations
              designed for the moments that matter most.
            </p>
          </div>

          {/* STAGGERED OCCASION CARDS */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {occasions.slice(0, 6).map((occasion, index) => (
              <Link
                key={occasion.name}
                to={occasion.path}
                state={{
                  occasion: occasion.name,
                  selectedOccasion: occasion.name,
                }}
                className={`group relative block ${index % 3 === 1 ? "lg:mt-20" : ""
                  } ${index % 3 === 2 ? "lg:mt-10" : ""}`}
              >
                <div
                  className={`relative overflow-hidden rounded-sm ${index % 2 === 0
                    ? "h-[420px] md:h-[500px]"
                    : "h-[340px] md:h-[420px]"
                    }`}
                >
                  {/* IMAGE */}
                  <img
                    src={occasion.image}
                    alt={occasion.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-110"
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent transition-all duration-500 group-hover:from-black/80" />

                  {/* TOP LABEL */}
                  <div className="absolute left-5 top-5 flex items-center gap-2 md:left-7 md:top-7">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e0bd91]" />
                    <span className="text-[9px] uppercase tracking-[0.25em] text-white/90">
                      Celebration {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* CONTENT */}
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <p className="mb-2 text-xs text-white/70">
                      {occasion.subtitle}
                    </p>

                    <div className="flex items-end justify-between gap-3">
                      <h3 className="font-serif text-4xl font-light text-white md:text-5xl">
                        {occasion.name}
                      </h3>

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-500 group-hover:border-[#d6b68c] group-hover:bg-[#d6b68c] group-hover:text-[#33251f] group-hover:rotate-45">
                        ↗
                      </span>
                    </div>

                    <div className="mt-5 h-px w-full bg-white/30">
                      <div className="h-px w-0 bg-[#d6b68c] transition-all duration-700 group-hover:w-full" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>


          {/* OTHER OCCASIONS */}
          <div className="mt-20 border-t border-[#d8cbb9] pt-10">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#a58a68]">
                  Explore more
                </p>
                <h3 className="font-serif text-3xl font-light text-[#45332a] md:text-4xl">
                  More beautiful moments.
                </h3>
              </div>

              <p className="text-xs text-[#78685d]">
                Every occasion deserves something special.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {occasions.slice(6).map((occasion, index) => (
                <Link
                  key={occasion.name}
                  to={occasion.path}
                  state={{
                    occasion: occasion.name,
                    selectedOccasion: occasion.name,
                  }}
                  className="group relative overflow-hidden rounded-sm border border-[#dfd4c6] bg-[#f3eee7] p-5 transition-all duration-300 hover:border-[#b69a78] hover:bg-[#eee5d9] md:p-7"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-[9px] tracking-[0.2em] text-[#a58a68]">
                      0{index + 7}
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d4c5b2] text-[#8b7259] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-[#d6b68c] group-hover:text-[#34251e]">
                      ↗
                    </span>
                  </div>

                  <h4 className="mt-8 font-serif text-xl font-light text-[#45332a] transition-colors group-hover:text-[#9b795b] md:text-2xl">
                    {occasion.name}
                  </h4>

                  <p className="mt-2 text-[10px] leading-5 text-[#8b7b6d] md:text-xs">
                    {occasion.subtitle}
                  </p>

                  <div className="mt-6 h-px w-full bg-[#ded2c2]">
                    <div className="h-px w-0 bg-[#b69a78] transition-all duration-500 group-hover:w-full" />
                  </div>
                </Link>
              ))}
            </div>
          </div>


        </div>
      </section>



      {/* COLLECTION */}
      <section
        id="collection"
        className="px-6 py-24 md:px-12 md:py-32 lg:px-24"
      >
        <div className="mx-auto max-w-[1500px]">

          {/* HEADER */}
          <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-[10px] uppercase tracking-[0.4em] text-[#a58a68]">
                The Invora edit
              </p>

              <h2 className="font-serif text-5xl font-light leading-tight md:text-7xl">
                Designed to
                <br />
                <span className="italic text-[#916f59]">
                  be remembered.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-8 text-[#78685d] md:pb-3">
              A curated collection of designs where every detail has a purpose
              and every invitation tells its own story.
            </p>
          </div>

          {/* EDITORIAL COLLECTION */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">

            {/* FEATURED DESIGN */}
            <Link
              to={featured[0].link}
              className="group relative block overflow-hidden lg:col-span-7"
            >
              <div className="relative h-[480px] overflow-hidden md:h-[650px]">
                <img
                  src={featured[0].image}
                  alt={featured[0].title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#241914]/80 via-transparent to-[#241914]/10" />

                {/* Top label */}
                <div className="absolute left-6 top-6 flex items-center gap-3 md:left-10 md:top-10">
                  <span className="h-px w-8 bg-[#d6b68c]" />

                  <span className="text-[9px] uppercase tracking-[0.3em] text-white/90">
                    Featured design
                  </span>
                </div>

                {/* Bottom content */}
                <div className="absolute inset-x-0 bottom-0 p-7 md:p-10">
                  <p className="mb-3 text-[9px] uppercase tracking-[0.3em] text-[#d6b68c]">
                    {featured[0].type}
                  </p>

                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-4xl font-light text-white md:text-6xl">
                        {featured[0].title}
                      </h3>

                      <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
                        {featured[0].description}
                      </p>
                    </div>

                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/50 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-[#d6b68c] group-hover:bg-[#d6b68c] group-hover:text-[#33251f]">
                      ↗
                    </span>
                  </div>
                </div>
              </div>
            </Link>

            {/* RIGHT SIDE COLLECTION */}
            <div className="flex flex-col gap-8 lg:col-span-5">

              {/* GOLDEN HOUR */}
              <Link
                to={featured[1].link}
                className="group relative block overflow-hidden lg:mt-16"
              >
                <div className="relative h-[300px] overflow-hidden md:h-[360px]">
                  <img
                    src={featured[1].image}
                    alt={featured[1].title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#241914]/75 via-transparent to-[#241914]/10" />

                  <div className="absolute left-6 top-6">
                    <p className="text-[9px] uppercase tracking-[0.3em] text-white/80">
                      {featured[1].type}
                    </p>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-3xl font-light text-white md:text-4xl">
                          {featured[1].title}
                        </h3>

                        <p className="mt-3 text-xs text-white/70">
                          {featured[1].description}
                        </p>
                      </div>

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/50 text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#d6b68c] group-hover:text-[#33251f]">
                        ↗
                      </span>
                    </div>
                  </div>
                </div>
              </Link>

              {/* SOFTLY FOREVER */}
              <Link
                to={featured[2].link}
                className="group relative block overflow-hidden"
              >
                <div className="relative h-[300px] overflow-hidden md:h-[360px]">
                  <img
                    src={featured[2].image}
                    alt={featured[2].title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#241914]/80 via-transparent to-[#241914]/10" />

                  <div className="absolute left-6 top-6">
                    <p className="text-[9px] uppercase tracking-[0.3em] text-white/80">
                      {featured[2].type}
                    </p>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-3xl font-light text-white md:text-4xl">
                          {featured[2].title}
                        </h3>

                        <p className="mt-3 text-xs text-white/70">
                          {featured[2].description}
                        </p>
                      </div>

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/50 text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#d6b68c] group-hover:text-[#33251f]">
                        ↗
                      </span>
                    </div>
                  </div>
                </div>
              </Link>

            </div>
          </div>

          {/* BOTTOM CTA */}
          <div className="mt-20 flex flex-col items-center border-t border-[#d8cbb9] pt-10 text-center">
            <p className="mb-5 text-[9px] uppercase tracking-[0.35em] text-[#a58a68]">
              Find the perfect expression
            </p>

            <Link
              to="/templates"
              className="group inline-flex items-center gap-5 border border-[#b9a38a] px-8 py-5 text-[10px] uppercase tracking-[0.22em] transition-all duration-300 hover:bg-[#49342b] hover:text-white"
            >
              Explore all designs

              <span className="transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>
          </div>

        </div>
      </section>


      {/* EXPERIENCE */}
      <section
        id="experience"
        className="bg-[#352720] px-6 py-28 text-[#f8f5ef] md:px-12 md:py-36 lg:px-24"
      >
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-20 text-center">
            <p className="mb-6 text-[10px] uppercase tracking-[0.4em] text-[#d1b18a]">
              Simple by design
            </p>

            <h2 className="font-serif text-5xl font-light md:text-7xl">
              Your moment.
              <br />
              <span className="italic text-[#d1b18a]">Your story.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-14 md:grid-cols-3 md:gap-10">
            {[
              {
                number: "01",
                title: "Choose your style",
                description:
                  "Explore a collection of thoughtfully designed invitations made for every celebration.",
              },
              {
                number: "02",
                title: "Make it yours",
                description:
                  "Add your names, dates, venue and personal details to make every design uniquely yours.",
              },
              {
                number: "03",
                title: "Share the moment",
                description:
                  "Create your invitation and share your celebration with the people who matter most.",
              },
            ].map((step) => (
              <div key={step.number} className="border-t border-white/20 pt-8">
                <span className="font-serif text-4xl font-light text-[#d1b18a]">
                  {step.number}
                </span>

                <h3 className="mt-8 font-serif text-3xl font-light">
                  {step.title}
                </h3>

                <p className="mt-5 max-w-sm text-sm leading-7 text-white/60">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden px-6 py-32 md:px-12 md:py-40 lg:px-24">
        <img
          src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2200&q=85"
          alt="Romantic celebration"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-[#281d19]/65" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="mb-7 text-[10px] uppercase tracking-[0.4em] text-[#dfc19a]">
            Your celebration begins here
          </p>

          <h2 className="font-serif text-5xl font-light leading-tight text-white md:text-8xl">
            Make it a moment
            <br />
            <span className="italic text-[#dfc19a]">worth sharing.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-lg text-sm leading-7 text-white/75">
            Create something beautiful for the people you love.
            Because the best celebrations begin with an invitation.
          </p>

          <Link
            to="/occasions"
            className="group mt-10 inline-flex items-center gap-5 bg-[#d6b68c] px-9 py-5 text-[10px] uppercase tracking-[0.22em] text-[#35251d] transition duration-300 hover:bg-[#f0d9b8]"
          >
            Begin your creation <Arrow />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#211a17] px-6 py-14 text-white md:px-12 lg:px-24">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-12 md:flex-row md:items-end">
            <div>
              <Link to="/" className="font-serif text-4xl tracking-wide">
                invora<span className="text-[#d6b68c">.</span>
              </Link>

              <p className="mt-4 max-w-sm text-xs leading-6 text-white/50">
                Thoughtful invitations for life's most unforgettable moments.
              </p>
            </div>

            <Link
              to="/occasions"
              className="group flex items-center gap-4 text-xs uppercase tracking-[0.2em] text-[#d6b68c] transition hover:text-white"
            >
              Create your invitation <Arrow />
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-5 pt-7 md:flex-row md:items-center">
            <p className="text-[10px] tracking-wide text-white/40">
              © {new Date().getFullYear()} Invora. Made with love.
            </p>

            <div className="flex gap-7 text-[10px] uppercase tracking-[0.15em] text-white/50">
              <Link to="/templates" className="transition hover:text-white">
                Collection
              </Link>

              <Link to="/occasions" className="transition hover:text-white">
                Occasions
              </Link>
            </div>
          </div>
        </div>
      </footer>

    </main>
  );
}
