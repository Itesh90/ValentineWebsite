export default function TreatmentHero() {
    return (
        <section className="pt-32 pb-16 px-4 md:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-6">
                <div className="flex items-center gap-2 text-accent font-semibold tracking-wide text-sm uppercase">
                    <a className="hover:underline" href="#">Treatments</a>
                    <span className="material-symbols-outlined text-xs">chevron_right</span>
                    <span className="text-primary/60">Radiation Oncology</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-extrabold text-primary leading-[1.1] tracking-tight font-display">
                    Cyberknife S7 SBRT
                </h1>
                <p className="text-lg text-primary/70 leading-relaxed max-w-xl">
                    Experience the next generation of robotic radiation therapy. Our Cyberknife S7 system provides non-invasive treatment for tumors throughout the body with sub-millimeter precision, minimizing side effects and recovery time.
                </p>
                <div className="flex flex-wrap gap-4 mt-4">
                    <button className="bg-primary text-white px-8 py-4 rounded-full text-base font-bold shadow-md hover:bg-primary/90 transition-all flex items-center gap-2">
                        Schedule Now
                        <span className="material-symbols-outlined">calendar_today</span>
                    </button>
                    <button className="border-2 border-primary/10 bg-white/50 text-primary px-8 py-4 rounded-full text-base font-bold hover:bg-white transition-all">
                        Learn More
                    </button>
                </div>
            </div>
            <div className="relative group">
                <div className="absolute -inset-4 bg-accent/10 rounded-3xl blur-2xl group-hover:bg-accent/20 transition-all duration-500"></div>
                <div className="relative aspect-square w-full rounded-3xl bg-slate-200 overflow-hidden shadow-2xl border-8 border-white">
                    <div
                        className="w-full h-full bg-cover bg-center"
                        data-alt="Advanced medical robotic cancer treatment machine in clean room"
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAdZatPYv7mYaRCJEe3YSMBX_dzKX-iY1GievxYdNzx2frM_MXctPs3FIUW0ms4l-Dg1TWKhjunlAPcc2SKE7FD22LTARTHMqaI8-4jruVyxkkGDVU54kRx8oQHl-xvzWACY11Mw0gkfmWo83iQpbXyHIaGw6wZULGQDLKhaB-YMKJj4OjfiT1esfajO5dtT2Qvbq8P3Z1NX8y9srHBDtpha6hEjGV2mLrP_r-JXtCqKkUoJyn90afx3Vf90gP3innOVOPCJ6p7GqwZ')" }}
                    ></div>
                </div>
            </div>
        </section>
    );
}
