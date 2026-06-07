import womenimg from "../../assets/homeWomen.png";

const HeroSection = () => {
  return (
    <section className="grid lg:grid-cols-2 gap-16 items-center px-4 md:px-8 py-12">

      {/* Left Side */}
      <div className="space-y-8 px-5 md:px-8">

        <div className="inline-flex px-4 py-1.5 shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)] 
        rounded-full text-sm font-medium text-[#6200EE]">
          Revolutionizing Personalized Fashion
        </div>

        <h1 className="text-5xl lg:text-6xl  tracking-tight text-on-surface leading-tight title">
          Dress Intelligently with{" "}
          <span className="text-[#6366f1]">AI-Driven</span> Style.
        </h1>

        <p className="text-lg text-on-surface-variant max-w-xl">
          Discover a wardrobe that understands your personality. Silk uses advanced neural styling to curate outfits that match your vibe, size, and the occasion.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-6 pt-4">

          <button className="px-4 py-4 bg-surface rounded-xl shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]
          text-[#6366f1] font-semibold flex items-center gap-2 active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)] active:scale-95 transition-all">
  
            <span className="material-symbols-outlined text-md">
              auto_awesome
            </span>

            AI Stylist
          </button>

          <button className="px-4 py-4 bg-surface rounded-xl shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]
          text-on-surface-variant font-semibold hover:text-[#6366f1] transition-all">
            Explore Collection
          </button>

        </div>
      </div>

      {/* Right Side */}
      <div className="relative group px-4 md:px-8">

        <div className="relative aspect-[4/5] rounded-3xl shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]
        p-3 bg-surface overflow-visible">

          <img
            src={womenimg}
            alt="Women"
            className="w-full h-full object-cover rounded-2xl"
          />

          {/* Review Card */}
          <div className="absolute bottom-4 left-4 md:-bottom-8 md:-left-8 p-6 bg-surface rounded-2xl shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)] max-w-[220px]">

            <div className="flex gap-1 text-[#6200EE] mb-2">
              {Array(5).fill().map((_, i) => (
                <span
                  key={i}
                  className="material-symbols-outlined text-sm"
                >
                  star
                </span>
              ))}
            </div>

            <p className="text-xs font-medium text-on-surface">
              "The AI predicted my style perfectly for the gala."
            </p>

          </div>

        </div>
      </div>

    </section>
  );
};

export default HeroSection;