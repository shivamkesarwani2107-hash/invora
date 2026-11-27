
import { Link } from "react-router-dom";

function Templates() {
    const templates = [
        {
            name: "Royal Elegance",
            category: "Traditional",
            image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
            path: "/create/royal-elegance",
        },
        {
            name: "Garden Romance",
            category: "Floral",
            image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=80",
            path: "/create/garden-romance",
        },
        {
            name: "Minimal Love",
            category: "Minimal",
            image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
            path: "/create/minimal-love",
        },
        {
            name: "Golden Moments",
            category: "Luxury",
            image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
            path: "/create/golden-moments",
        },
        {
            name: "The Eternal",
            category: "Classic",
            image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
            path: "/create/the-eternal",
        },
        {
            name: "Modern Muse",
            category: "Modern",
            image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=900&q=80",
            path: "/create/modern-muse",
        },
        {
            name: "Ivory Dreams",
            category: "Elegant",
            image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80",
            path: "/create/ivory-dreams",
        },
        {
            name: "Mehfil",
            category: "Indian",
            image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80",
            path: "/create/mehfil",
        },
        {
            name: "Sage & Soul",
            category: "Nature",
            image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
            path: "/create/sage-soul",
        },
    ];

    return (
        <div className="min-h-screen bg-[#faf8f4] text-[#39352f]">
            <div className="max-w-7xl mx-auto px-5 md:px-10 py-7">

                {/* HEADER */}
                <Link to="/" className="text-3xl font-serif">
                    invora<span className="text-[#b89a76">.</span>
                </Link>

                {/* INTRO */}
                <div className="text-center py-16 md:py-24">
                    <p className="uppercase tracking-[4px] text-xs text-[#b09270]">
                        THE INVORA COLLECTION
                    </p>

                    <h1 className="text-5xl md:text-7xl font-serif mt-5 leading-tight">
                        Find the one
                        <span className="block italic text-[#b89a76] mt-2">
                            that feels like you.
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto mt-6 text-[#827a70] leading-7">
                        Thoughtfully designed invitations for your most
                        meaningful moments. Find your style, make it yours,
                        and share your story.
                    </p>
                </div>

                {/* TEMPLATE GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {templates.map((template, index) => (
                        <div key={index} className="group">

                            {/* IMAGE */}
                            <div className="relative h-[420px] rounded-2xl overflow-hidden bg-[#eee7dc]">

                                <img
                                    src={template.image}
                                    alt={template.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                                />

                                {/* OVERLAY */}
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition"></div>

                                {/* CATEGORY */}
                                <div className="absolute top-5 left-5 bg-[#faf8f4]/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs tracking-wide">
                                    {template.category}
                                </div>

                                {/* USE THIS TEMPLATE BUTTON */}
                                <Link
                                    to={template.path}
                                    className="absolute bottom-5 left-5 right-5 flex items-center justify-center text-center bg-[#faf8f4] text-[#50463b] py-3.5 rounded-full hover:bg-[#b89a76] hover:text-white transition duration-300 shadow-lg"
                                >
                                    Use this template →
                                </Link>

                            </div>

                            {/* TEXT */}
                            <div className="flex justify-between items-center mt-5">

                                <div>
                                    <h2 className="font-serif text-2xl">
                                        {template.name}
                                    </h2>

                                    <p className="text-sm text-[#93877a] mt-1">
                                        {template.category} Collection
                                    </p>
                                </div>

                                <span className="text-[#b89a76] text-xl">
                                    ↗
                                </span>

                            </div>

                        </div>
                    ))}

                </div>

                {/* BOTTOM CTA */}
                <div className="text-center py-24">

                    <p className="text-[#a58b6c] tracking-[3px] text-xs uppercase">
                        YOUR STORY · YOUR STYLE
                    </p>

                    <h2 className="text-4xl md:text-5xl font-serif mt-5">
                        Create something
                        <span className="italic text-[#b89a76]">
                            {" "}unforgettable.
                        </span>
                    </h2>

                    <Link
                        to="/"
                        className="inline-flex items-center justify-center mt-8 border border-[#b89a76] px-8 py-3.5 rounded-full hover:bg-[#b89a76] hover:text-white transition"
                    >
                        Back to home
                    </Link>

                </div>

            </div>
        </div>
    );
}

export default Templates;
