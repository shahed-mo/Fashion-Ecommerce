import Aboutimg from "../../assets/aboutImg.png"
const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-24 px-8">
        <div className=" mx-auto grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 p-4">
                <h1 className="text-5xl md:text-7xl font-headline font-extrabold tracking-tight text-on-surface leading-tight">
                    Timeless elegance,<span className="text-[#6366f1]">with a modern vision</span>
                </h1>
                <p className="text-md text-on-surface-variant leading-relaxed max-w-lg">
                    We combine the heritage of design with the luxury of style to offer
                    you an exceptional fashion experience that reflects your unique personality
                    and meets your aspirations for high-end elegance.
                </p>
                <div className="flex gap-6">
                    <button className="neomorph-raised px-8 py-4 rounded-xl text-[#6366f1] font-bold hover:scale-[1.02] transition-transform active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)]">
                    Discover our collection
                    </button>
                </div>
                </div>
            <div className="relative">
                <div className="neomorph-raised rounded-[2rem] overflow-hidden aspect-[4/5]">
                <img src={Aboutimg} alt="" className="w-full h-full object-cover" />
                </div>
            </div>
        </div>
    </section>
  )
}

export default HeroSection