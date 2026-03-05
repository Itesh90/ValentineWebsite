export default function SpecialitiesGrid() {
    return (
        <section className="py-12">
            <div className="text-center mb-12">
                <h2 className="font-display text-3xl md:text-4xl font-extrabold text-primary mb-4">Comprehensive Oncology Care</h2>
                <div className="w-20 h-1.5 bg-accent mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Card 1 */}
                <div className="bento-card group bg-white p-8 rounded-2xl border border-primary/5 shadow-sm hover:shadow-xl transition-all">
                    <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-3xl">psychology_alt</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Brain</h3>
                    <p className="text-primary/60 text-sm leading-relaxed">Precision radiosurgery for complex neurological conditions and primary tumors.</p>
                </div>
                {/* Card 2 */}
                <div className="bento-card group bg-white p-8 rounded-2xl border border-primary/5 shadow-sm hover:shadow-xl transition-all">
                    <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-3xl">respiratory_rate</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Lung</h3>
                    <p className="text-primary/60 text-sm leading-relaxed">Advanced respiratory gating technology to target lung tumors with millimetre accuracy.</p>
                </div>
                {/* Card 3 */}
                <div className="bento-card group bg-white p-8 rounded-2xl border border-primary/5 shadow-sm hover:shadow-xl transition-all">
                    <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-3xl">male</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Prostate</h3>
                    <p className="text-primary/60 text-sm leading-relaxed">Ultra-hypofractionated SBRT treatments completed in just 5 non-invasive sessions.</p>
                </div>
                {/* Card 4 */}
                <div className="bento-card group bg-white p-8 rounded-2xl border border-primary/5 shadow-sm hover:shadow-xl transition-all">
                    <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-3xl">female</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Breast</h3>
                    <p className="text-primary/60 text-sm leading-relaxed">Comprehensive screening and aesthetic-conscious oncoplastic surgical techniques.</p>
                </div>
                {/* Card 5 */}
                <div className="bento-card group bg-white p-8 rounded-2xl border border-primary/5 shadow-sm hover:shadow-xl transition-all">
                    <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-3xl">person</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Head &amp; Neck</h3>
                    <p className="text-primary/60 text-sm leading-relaxed">Multidisciplinary care focused on preserving speech, swallow, and visual functions.</p>
                </div>
                {/* Card 6 */}
                <div className="bento-card group bg-white p-8 rounded-2xl border border-primary/5 shadow-sm hover:shadow-xl transition-all">
                    <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-3xl">accessibility_new</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Spine</h3>
                    <p className="text-primary/60 text-sm leading-relaxed">Advanced neurological precision for metastatic spine lesions and cord compression.</p>
                </div>
            </div>
        </section>
    );
}
