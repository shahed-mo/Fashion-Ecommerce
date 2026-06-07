
const Contact = () => {
  return (
    <div className=" mx-auto px-6 py-12 md:py-20">
        <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-semibold text-on-surface mb-4">We are happy to communicate with you</h1>
            <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">Nous sommes là pour répondre à vos questions et vous aider à choisir vos vêtements de luxe chez Silk.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8 order-2 lg:order-1">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
                    <div className="p-6 rounded-xl bg-surface neomorph-raised flex items-start gap-4">
                        <div className="p-4 rounded-xl neomorph-inset text-[#6366f1]">
                            <span className="material-symbols-outlined">location_on</span>
                        </div>
                        <div>
                            <h3 className="font-semibold text-on-surface mb-1">Address</h3>
                            <p className="text-on-surface-variant text-sm leading-relaxed">Cairo, King Fahd Road<br/>Riyadh, Saudi Arabia</p>
                        </div>
                    </div>
                <div className="p-6 rounded-xl bg-surface neomorph-raised flex items-start gap-4">
                    <div className="p-4 rounded-xl neomorph-inset text-[#6366f1]">
                        <span className="material-symbols-outlined">call</span>
                    </div>
                <div>
                    <h3 className="font-semibold text-on-surface mb-1">Contact Us</h3>
                    <p className="text-on-surface-variant text-sm font-body" dir="ltr">+966 500 000 000</p>
                    <p className="text-on-surface-variant text-sm font-body" dir="ltr">support@silk-fashion.com</p>
                    </div>
                </div>
                </div>
                 <div className="rounded-2xl overflow-hidden neomorph-raised bg-surface h-72 relative group">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A luxurious, modern fashion studio in Riyadh featuring minimalist neomorphic interior design. Large glass windows allow soft daylight to illuminate elegant fabric displays and indigo-colored accents. The atmosphere is professional, airy, and high-end, reflecting the Silk brand identity in a sophisticated light-mode aesthetic." data-location="Riyadh" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5REx4cQiFHu32BVLDsHeupeUpfF_hhY1p2wZP1unpOb2wP7J01GgsMArbND0t-jIIUVopz0N1O0LrLimIEbFMxDQJyomNgGwgW51ZrCwo4Vk0ij6IdNHqHYKrtdbcDZvlxgotFuNbZkRdlOQQeIrCu6u2aXT4Uxxg9I091K3gJ1hQ1xdBwT6a4nmPZCb0xReNjv5CVZEQGCnZJouSnd2uKGuYG_eY_OPQB8J_6euVRxgCxgvRdgTwZhjAoqWYxCZdXL78ZPHK6d8"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent flex items-end p-6">
                <div className="bg-surface/90 backdrop-blur-md px-4 py-2 rounded-xl neomorph-raised flex items-center gap-2">
                <span className="material-symbols-outlined text-[#6366f1] text-sm">schedule</span>
                <span className="text-xs font-semibold text-on-surface">Working Hours: 9 AM - 10 PM</span>
                </div>
            </div>
             </div>
            </div>
            <div className="p-8 md:p-10 rounded-2xl bg-surface neomorph-raised order-1 lg:order-2">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-on-surface-variant mr-1">Full Name</label>
                        <input required className="w-full p-4 rounded-xl border-none bg-surface neomorph-inset focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all" placeholder="Enter your name here" type="text"/>
                    </div>
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-on-surface-variant mr-1">Email</label>
                    <input required className="w-full p-4 rounded-xl border-none bg-surface neomorph-inset focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all" placeholder="example@mail.com" type="email"/>
                </div>
                <div className="space-y-2">
                    <label className="block text-sm font-medium text-on-surface-variant mr-1">Subject</label>
                    <select className="w-full p-4 rounded-xl border-none bg-surface neomorph-inset focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all appearance-none">
                    <option>General Inquiry</option>
                    <option>Custom Order</option>
                    <option>Customer Service</option>
                    <option>Business Collaboration</option>
                    </select>
                </div>
            <div className="space-y-2">
                <label className="block text-sm font-medium text-on-surface-variant mr-1">Your Message</label>
                <textarea className="w-full p-4 rounded-xl border-none bg-surface neomorph-inset focus:ring-2 focus:ring-primary/20 text-on-surface outline-none transition-all" placeholder="How can we help you?" rows="4"></textarea>
            </div>
            <button className="w-full py-4 px-6 rounded-xl bg-surface text-[#6366f1] font-semibold neomorph-raised active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)] active:scale-[0.98] transition-all flex justify-center items-center gap-2">
                <span>Send Message</span>
                <span className="material-symbols-outlined">send</span>
            </button>
            </form>
        </div>
        </div>
    </div>
  )
}

export default Contact