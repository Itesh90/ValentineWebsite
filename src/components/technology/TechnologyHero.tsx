export default function TechnologyHero() {
    return (
        <section className="relative bg-primary text-white overflow-hidden py-24 md:py-32">
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full -mr-48 -mt-48 blur-3xl"></div>
            </div>
            <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 pt-16">
                <div className="max-w-3xl text-center mx-auto">
                    <span className="inline-block text-accent font-bold tracking-[0.2em] text-xs mb-6 uppercase">
                        World-Class Infrastructure
                    </span>
                    <h1 className="text-4xl md:text-6xl font-black leading-[1.1] mb-8 tracking-tight font-display">
                        Precision Oncology Powered by <span className="text-accent">Next-Gen</span> Technology.
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
                        We combine top-tier medical expertise with the most advanced robotic and imaging systems available globally to define the new standard of care.
                    </p>
                </div>
            </div>
        </section>
    );
}
