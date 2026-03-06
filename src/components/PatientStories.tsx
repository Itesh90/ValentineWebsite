"use client";

export default function PatientStories({ hideHero = false }: { hideHero?: boolean }) {
    const stories = [
        {
            quote: "The Cyberknife treatment was exactly as promised — pain-free and over in just a few days. I was able to continue my normal life without missing a beat.",
            name: "Aarti M.",
            role: "Brain Tumor Survivor",
        },
        {
            quote: "Choosing Valentis for my prostate treatment was the best decision. The 5-session SBRT protocol saved me weeks of hospital visits.",
            name: "Rajesh S.",
            role: "Prostate Cancer Survivor",
        },
        {
            quote: "I was terrified of radiation, but the precision of the S7 system meant my healthy tissue was fully protected. I'm cancer-free and so grateful.",
            name: "Meera P.",
            role: "Breast Cancer Survivor",
        },
        {
            quote: "Traditional surgery wasn't an option for me. Cyberknife gave me my life back in just three sessions with almost no side effects.",
            name: "Sanjay G.",
            role: "Lung Tumor Survivor",
        },
    ];

    return (
        <section className={`py-24 md:py-32 ${hideHero ? 'bg-transparent py-12 md:py-20' : 'bg-slate-50'}`}>
            <div className="mx-auto max-w-7xl px-4 md:px-8">
                {/* Section Header */}
                {!hideHero && (
                    <div className="mb-16 text-center max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-bold font-display text-primary leading-tight mb-4">
                            Proof in Every Patient
                        </h2>
                        <p className="text-lg text-primary/70">
                            Hear directly from the people whose lives have been transformed by our
                            world-class medical team and state-of-the-art technology.
                        </p>
                    </div>
                )}

                {/* Stories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {stories.map((story) => (
                        <div
                            key={story.name}
                            className="bg-white rounded-2xl p-8 border border-primary/5 shadow-sm flex flex-col gap-6 relative group overflow-hidden hover:shadow-lg transition-shadow"
                        >
                            {/* Decorative accent blob */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full -z-10 group-hover:scale-150 transition-transform duration-500"></div>

                            {/* Quote icon */}
                            <div className="text-accent">
                                <span className="material-symbols-outlined text-4xl">format_quote</span>
                            </div>

                            {/* Quote text */}
                            <p className="text-primary/80 italic text-lg leading-relaxed relative z-10">
                                &ldquo;{story.quote}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="mt-auto pt-6 border-t border-primary/10">
                                <h4 className="font-bold text-primary font-display">{story.name}</h4>
                                <p className="text-sm text-primary/60">{story.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
