
const FashionSection = () => {
  return (
    <section className="py-24 px-8 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="order-2 md:order-1">
                    <div className="neomorph-raised rounded-[2.5rem] p-4 bg-surface">
                        <div className="rounded-[2rem] overflow-hidden">
                            <img className="w-full h-auto" data-alt="منظر هادئ لمصنع نسيج تقليدي يعمل بطرق مستدامة ومنسجم مع الطبيعة المحيطة." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyixXpKWLCrLjEjdSAVuys_PIzbw4PVqcuuv7lqfqE64elvJawh-SOBwR8scWRhy0VBb6TyfK_LynlqT1GkV6-NuflAAnhiDYoch0wE5g5kE3Hz4JZudlnzP_2njk0DxZxcdB39znXEi2_0F-O6G0zWzodVIRyLHLJq0krhsuzIXqI4PU9Yvv4gKFW4MD7OJcc2IbfIVRdUtA3SRfR9hAJruDZVkF6_hyloEYGM5MwW1emRZ4Qw0UZ5EoFbOc8vMnLR1aHTFPvhBQ"/>
                        </div>
                    </div>
                </div>
            <div className="order-1 md:order-2 space-y-8">
                <h2 className="text-3xl font-headline font-bold text-on-surface">Conscious fashion for a better planet</h2>
                <p className="text-md text-on-surface-variant leading-relaxed">We are committed to providing fashion that respects the earth and its inhabitants. By adopting the "slow fashion" model, we produce high-quality pieces that last for years, reducing overconsumption and waste.</p>
                <ul className="space-y-4">
                    <li className="flex items-center gap-4 text-on-surface font-semibold">
                        <span className="neomorph-inset p-2 rounded-full text-[#6366f1]"><span className="material-symbols-outlined text-sm" data-icon="check">check</span></span>
                        Ethical and responsible supply
                    </li>
                    <li className="flex items-center gap-4 text-on-surface font-semibold">
                        <span className="neomorph-inset p-2 rounded-full text-[#6366f1]"><span className="material-symbols-outlined text-sm" data-icon="check">check</span></span>
                        Support local and handcrafted industries
                    </li>
                    <li className="flex items-center gap-4 text-on-surface font-semibold">
                        <span className="neomorph-inset p-2 rounded-full text-[#6366f1]"><span className="material-symbols-outlined text-sm" data-icon="check">check</span></span>
                        Fully eco-friendly packaging
                   </li>
                </ul>
            </div>
            </div>
        </div>
    </section>
  )
}

export default FashionSection