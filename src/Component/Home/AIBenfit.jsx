import { Link } from "react-router-dom";

const AIBenefit = () => {
  return (
    <section className="px-5 md:px-8 py-12">

      <div
        className="rounded-[2.5rem] bg-surface p-8 md:p-12 overflow-hidden relative
        shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]"
      >

        {/* Background Icon */}
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none flex items-center justify-center">

          <span
            className="material-symbols-outlined text-[180px] md:text-[300px] text-[#6366f1] rotate-12"
          >
            psychology
          </span>

        </div>

        {/* Content */}
        <div className="relative z-10 max-w-2xl space-y-10">

          <h2 className="text-3xl md:text-4xl font-semibold text-on-surface leading-tight">
            The Intelligence Behind the Style
          </h2>

          {/* Features */}
          <div className="grid gap-8">

            {/* Item 1 */}
            <div className="flex gap-6 items-start hover:-translate-y-1 transition-all duration-300">

              <div
                className="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center flex-shrink-0
                shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]"
              >

                <span className="material-symbols-outlined text-[#6366f1] text-3xl">
                  camera
                </span>

              </div>

              <div>

                <h4 className="text-xl font-bold text-on-surface mb-2">
                  Visual Mapping
                </h4>

                <p className="text-on-surface-variant leading-relaxed">
                  Upload a photo of your closet or your favorite inspiration,
                  and our AI maps your aesthetic DNA in seconds.
                </p>

              </div>
            </div>

            {/* Item 2 */}
            <div className="flex gap-6 items-start hover:-translate-y-1 transition-all duration-300">

              <div
                className="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center flex-shrink-0
                shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]"
              >

                <span className="material-symbols-outlined text-[#6366f1] text-3xl">
                  straighten
                </span>

              </div>

              <div>

                <h4 className="text-xl font-bold text-on-surface mb-2">
                  Precision Sizing
                </h4>

                <p className="text-on-surface-variant leading-relaxed">
                  Our neural network analyzes cross-brand data to ensure a
                  perfect fit every single time. No more returns.
                </p>

              </div>
            </div>

            {/* Item 3 */}
            <div className="flex gap-6 items-start hover:-translate-y-1 transition-all duration-300">

              <div
                className="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center flex-shrink-0
                shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]"
              >

                <span className="material-symbols-outlined text-[#6366f1] text-3xl">
                  event_available
                </span>

              </div>

              <div>

                <h4 className="text-xl font-bold text-on-surface mb-2">
                  Event Ready
                </h4>

                <p className="text-on-surface-variant leading-relaxed">
                  Input your calendar events, and the AI Stylist will curate
                  the perfect attire for every specific meeting or social event.
                </p>

              </div>
            </div>

          </div>

          {/* Button */}
          <button
            className="px-6 py-4 bg-surface rounded-xl
            shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]
            text-[#6366f1] font-semibold flex items-center gap-2
            active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)]
            active:scale-95 transition-all"
          >

           <Link to="/ai-stylist" className="flex items-center gap-2">
            <span className="material-symbols-outlined">
              auto_awesome
            </span>

            Try AI Stylist Now
           </Link>

          </button>

        </div>

      </div>

    </section>
  );
};

export default AIBenefit;