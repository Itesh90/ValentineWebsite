export default function TreatmentBenefits() {
    return (
        <section className="max-w-7xl mx-auto py-24 px-4 md:px-8">
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-primary mb-4 font-display">Why Choose Cyberknife S7?</h2>
                <div className="w-20 h-1.5 bg-accent mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Card 1 */}
                <div className="bento-card group bg-white p-8 rounded-2xl border border-primary/5 shadow-sm hover:shadow-xl transition-all">
                    <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-3xl">shield</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">100% Non-Invasive</h3>
                    <p className="text-primary/60 text-sm leading-relaxed">
                        No surgery, no incisions, and no anesthesia required. The procedure is entirely pain-free and outpatient-based.
                    </p>
                </div>
                {/* Card 2 */}
                <div className="bento-card group bg-white p-8 rounded-2xl border border-primary/5 shadow-sm hover:shadow-xl transition-all">
                    <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-3xl">target</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Sub-millimeter Precision</h3>
                    <p className="text-primary/60 text-sm leading-relaxed">
                        Real-time motion tracking ensures radiation hits only the tumor, protecting surrounding healthy tissues.
                    </p>
                </div>
                {/* Card 3 */}
                <div className="bento-card group bg-white p-8 rounded-2xl border border-primary/5 shadow-sm hover:shadow-xl transition-all">
                    <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-3xl">schedule</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">1 to 5 Sessions</h3>
                    <p className="text-primary/60 text-sm leading-relaxed">
                        Unlike traditional radiation requiring weeks of daily visits, Cyberknife treatment is completed in 1 to 5 sessions.
                    </p>
                </div>
            </div>
        </section>
    );
}
