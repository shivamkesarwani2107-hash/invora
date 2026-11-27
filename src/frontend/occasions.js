
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Occasions() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState("");
  const [customName, setCustomName] = useState("");

  const occasions = [
    { name: "Wedding", number: "01", subtitle: "A beautiful beginning", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85" },
    { name: "Haldi", number: "02", subtitle: "Colors of happiness", image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85" },
    { name: "Mehndi", number: "03", subtitle: "Tradition in every detail", image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85" },
    { name: "Sangeet", number: "04", subtitle: "Let the music begin", image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=900&q=85" },
    { name: "Reception", number: "05", subtitle: "An evening to remember", image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85" },
    { name: "Engagement", number: "06", subtitle: "Two hearts, one promise", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85" },
    { name: "Birthday", number: "07", subtitle: "Make a wish", image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85" },
    { name: "Anniversary", number: "08", subtitle: "Love that grows forever", image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85" },
    { name: "Baby Shower", number: "09", subtitle: "A little bundle of joy", image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=85" },
    { name: "Housewarming", number: "10", subtitle: "New home, new memories", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85" },
    { name: "Graduation", number: "11", subtitle: "A chapter worth celebrating", image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=85" },
    { name: "Farewell", number: "12", subtitle: "Moments that stay", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=85" },
  ];

  const handleContinue = () => {
    const name = selected === "Other" ? customName.trim() : selected;
    if (!name) return;
    navigate(`/invite/${encodeURIComponent(name.toLowerCase())}`);
  };

  return (
    <main className="min-h-screen bg-[#f8f5ef] text-[#33251f]">

      {/* NAVBAR */}
      <nav className="border-b border-[#e9e0d4]">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-6 md:px-12 lg:px-20">
          <Link to="/" className="font-serif text-3xl tracking-wide">
            invora<span className="text-[#b89a76]">.</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#a18460]">
              Create your invitation
            </span>
          </div>

          <Link
            to="/"
            className="text-xs text-[#74675b] transition hover:text-[#a18460]"
          >
            ← Back to home
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-4 pt-5 md:px-8">
        <div className="group relative mx-auto h-[580px] max-w-[1600px] overflow-hidden md:h-[720px]">

          <img
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2400&q=90"
            alt="Elegant celebration"
            className="absolute inset-0 h-full w-full object-cover object-center transition duration-[1500ms] group-hover:scale-[1.03]"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#211916]/80 via-[#211916]/30 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

          <div className="relative flex h-full items-center px-7 md:px-16 lg:px-24">
            <div className="max-w-3xl text-white">

              <div className="flex items-center gap-4">
                <span className="h-px w-10 bg-[#d5b48b]" />
                <p className="text-[9px] uppercase tracking-[0.4em] text-[#e3c39d] md:text-xs">
                  YOUR STORY STARTS HERE
                </p>
              </div>

              <h1 className="mt-8 font-serif text-6xl font-light leading-[1.05] sm:text-7xl md:text-8xl lg:text-[110px]">
                Celebrate
                <br />
                <span className="italic text-[#e0bd95]">beautifully.</span>
              </h1>

              <p className="mt-7 max-w-md text-sm leading-7 text-white/75 md:text-base md:leading-8">
                Every celebration has a story. Give yours a beautiful beginning
                with an invitation that feels just as special as the moment.
              </p>

              <a
                href="#create"
                className="mt-9 inline-flex items-center gap-5 border border-white/50 px-7 py-4 text-[10px] uppercase tracking-[0.2em] transition duration-300 hover:border-[#e0bd95] hover:bg-[#e0bd95] hover:text-[#30251e]"
              >
                Choose your occasion
                <span>↓</span>
              </a>
            </div>
          </div>

          <div className="absolute bottom-8 right-8 hidden text-[9px] tracking-[0.3em] text-white/60 md:block">
            INVORA — CELEBRATE YOUR WAY
          </div>
        </div>
      </section>

      {/* OCCASION SELECTOR */}
      <section id="create" className="px-5 py-24 md:px-12 md:py-32 lg:px-20">

        <div className="mx-auto max-w-[1500px]">

          {/* SECTION HEADING */}
          <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2 md:items-end">

            <div>
              <p className="mb-5 text-[10px] uppercase tracking-[0.4em] text-[#a18460]">
                Step 01 — The occasion
              </p>

              <h2 className="font-serif text-5xl font-light leading-tight md:text-7xl">
                What are we
                <br />
                <span className="italic text-[#99795d]">celebrating?</span>
              </h2>
            </div>

            <div className="md:ml-auto md:max-w-md">
              <p className="text-sm leading-7 text-[#7d7064] md:text-base">
                From grand celebrations to intimate gatherings, choose the
                occasion and discover an invitation made for your moment.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="h-px w-12 bg-[#c2a47d]" />
                <span className="font-serif text-sm italic text-[#9a795b]">
                  Made for memories
                </span>
              </div>
            </div>
          </div>

          {/* OCCASION CARDS */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {occasions.map((occasion, index) => {
              const isSelected = selected === occasion.name;

              return (
                <button
                  key={occasion.name}
                  onClick={() => setSelected(occasion.name)}
                  className={`group relative overflow-hidden text-left transition-all duration-300 ${
                    index === 0 || index === 5
                      ? "sm:row-span-1"
                      : ""
                  }`}
                >
                  <div className={`relative h-[390px] overflow-hidden md:h-[450px] ${
                    isSelected ? "ring-2 ring-[#b99a74] ring-offset-4 ring-offset-[#f8f5ef]" : ""
                  }`}>

                    <img
                      src={occasion.image}
                      alt={occasion.name}
                      className={`h-full w-full object-cover transition duration-700 ${
                        isSelected ? "scale-105" : "group-hover:scale-105"
                      }`}
                    />

                    <div className={`absolute inset-0 transition duration-500 ${
                      isSelected
                        ? "bg-[#30241d]/55"
                        : "bg-gradient-to-t from-[#201914]/80 via-black/10 to-transparent group-hover:from-[#201914]/90"
                    }`} />

                    {/* NUMBER */}
                    <div className="absolute left-6 top-6">
                      <span className="text-[9px] tracking-[0.3em] text-white/65">
                        {occasion.number}
                      </span>
                    </div>

                    {/* SELECTION INDICATOR */}
                    <div className={`absolute right-6 top-6 flex h-8 w-8 items-center justify-center border transition duration-300 ${
                      isSelected
                        ? "border-[#d8b990] bg-[#d8b990] text-[#34251e]"
                        : "border-white/60 text-white opacity-0 group-hover:opacity-100"
                    }`}>
                      {isSelected ? "✓" : "+"}
                    </div>

                    {/* CONTENT */}
                    <div className="absolute bottom-0 left-0 right-0 p-7 md:p-8">

                      <p className="mb-3 text-[9px] uppercase tracking-[0.25em] text-[#e0bd95]">
                        {isSelected ? "YOUR SELECTED OCCASION" : "CELEBRATE"}
                      </p>

                      <h3 className="font-serif text-4xl font-light text-white md:text-5xl">
                        {occasion.name}
                      </h3>

                      <p className="mt-3 text-xs text-white/70">
                        {occasion.subtitle}
                      </p>

                      <div className={`mt-5 h-px transition-all duration-500 ${
                        isSelected ? "w-full bg-[#d8b990]" : "w-12 bg-white/40 group-hover:w-full"
                      }`} />

                    </div>
                  </div>
                </button>
              );
            })}

            {/* OTHER CARD */}
            <button
              onClick={() => setSelected("Other")}
              className="group relative min-h-[390px] overflow-hidden border border-[#ded2c1] bg-[#eee8df] text-left transition duration-300 hover:bg-[#e8dfd3] md:min-h-[450px]"
            >
              <div className="absolute inset-0 flex flex-col justify-between p-7 md:p-9">

                <div className="flex items-center justify-between">
                  <span className="text-[9px] tracking-[0.3em] text-[#a18460]">
                    13
                  </span>

                  <span className={`flex h-8 w-8 items-center justify-center border transition ${
                    selected === "Other"
                      ? "border-[#302820] bg-[#302820] text-white"
                      : "border-[#c6b59e] text-[#88735c] group-hover:border-[#302820]"
                  }`}>
                    {selected === "Other" ? "✓" : "+"}
                  </span>
                </div>

                <div>
                  <p className="mb-4 text-[9px] uppercase tracking-[0.3em] text-[#a18460]">
                    SOMETHING UNIQUE
                  </p>

                  <h3 className="font-serif text-5xl font-light text-[#49362c] md:text-6xl">
                    Your own
                    <br />
                    <span className="italic">occasion.</span>
                  </h3>

                  <p className="mt-4 text-sm text-[#827363]">
                    Dream it. Name it. Celebrate it.
                  </p>

                  <div className="mt-6 h-px w-12 bg-[#b89a76] transition-all duration-500 group-hover:w-full" />
                </div>
              </div>
            </button>

          </div>

          {/* CUSTOM INPUT */}
          {selected === "Other" && (
            <div className="mt-8 border border-[#e3d8ca] bg-[#f0ebe3] p-6 md:p-9">
              <label className="mb-4 block font-serif text-2xl text-[#49362c]">
                Tell us what you're celebrating
              </label>

              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="e.g. Retirement party, reunion, festive gathering..."
                className="w-full border-b border-[#cbbba6] bg-transparent px-1 py-4 text-sm text-[#49362c] outline-none transition placeholder:text-[#a79a89] focus:border-[#8c6f52]"
              />
            </div>
          )}

          {/* BOTTOM CONTROLS */}
          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-[#e1d7ca] pt-8 md:flex-row md:items-center">

            <div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-[#a18460]">
                YOUR SELECTION
              </p>

              <p className="mt-2 font-serif text-2xl text-[#49362c]">
                {selected
                  ? selected === "Other"
                    ? customName || "Your own occasion"
                    : selected
                  : "Choose an occasion to continue"}
              </p>
            </div>

            <button
              onClick={handleContinue}
              disabled={!selected || (selected === "Other" && !customName.trim())}
              className="group inline-flex items-center justify-center gap-8 bg-[#33251f] px-9 py-5 text-[10px] uppercase tracking-[0.22em] text-white transition duration-300 hover:bg-[#9a795b] disabled:cursor-not-allowed disabled:opacity-30"
            >
              Continue to designs
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#e5dbcf] px-6 py-9 md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <Link to="/" className="font-serif text-3xl">
            invora<span className="text-[#b89a76]">.</span>
          </Link>

          <p className="text-xs text-[#918678]">
            Designed for life's beautiful moments.
          </p>

          <Link
            to="/"
            className="text-xs text-[#847566] transition hover:text-[#a18460]"
          >
            Back to home ↑
          </Link>

        </div>
      </footer>

    </main>
  );
}

export default Occasions;
