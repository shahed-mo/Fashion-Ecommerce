
const StorySection = () => {
  return (
    <section className="py-24 px-8 bg-surface">
        <div className=" mx-auto">
            <div className="neomorph-inset rounded-[3rem] p-12 md:p-20 grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-4xl font-headline font-bold text-on-surface mb-8">Our Story</h2>
                    <div className="space-y-6 text-on-surface-variant text-lg leading-relaxed">
                        <p>We believe that fashion is not just about clothes, but an expression of identity and
                            Our journey began with a deep
                            passion for beauty and intricate details.
                        </p>
                        <p>Since our inception, we have aimed to redefine the concept of sophistication, while adhering to the highest quality standards in selecting fabrics and executing designs that last.</p>
                        <p>Our mission is to offer fashion that combines comfort and luxury, while maintaining a positive environmental footprint through ethical and conscious business practices.</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div class="neomorph-raised p-8 rounded-3xl flex flex-col items-center text-center">
                        <span className="material-symbols-outlined text-[#6366f1] text-4xl mb-4" data-icon="history_edu">history_edu</span>
                        <h4 className="font-bold text-on-surface mb-2">Our heritage</h4>
                        <p className="text-sm text-on-surface-variant">Deep roots in the art of sewing.</p>
                        </div>
                        <div className="neomorph-raised p-8 rounded-3xl flex flex-col items-center text-center translate-y-8">
                            <span className="material-symbols-outlined text-tertiary text-4xl mb-4" data-icon="diamond">diamond</span>
                            <h4 className="font-bold text-on-surface mb-2">Superior quality</h4>
                            <p className="text-sm text-on-surface-variant">The best materials, carefully selected.</p>
                        </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default StorySection