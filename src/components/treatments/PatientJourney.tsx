export default function PatientJourney() {
    return (
        <section className="bg-primary text-white py-24 px-4 md:px-8 mt-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="max-w-5xl mx-auto relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-4xl font-bold mb-4 font-display">Your Treatment Journey</h2>
                    <p className="text-slate-300 text-lg">A clear roadmap for your care and recovery at Valentis.</p>
                </div>
                <div className="relative space-y-12">
                    {/* Timeline Vertical Line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/20 -translate-x-1/2 hidden md:block"></div>

                    {/* Step 1 */}
                    <div className="flex flex-col md:flex-row items-center gap-8 relative">
                        <div className="w-full md:w-1/2 md:text-right">
                            <h4 className="text-xl font-bold mb-2">01. Initial Consultation</h4>
                            <p className="text-slate-300">Detailed review of your medical records and a personalized assessment by our oncology specialists.</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-accent border-4 border-primary z-20 flex-shrink-0"></div>
                        <div className="hidden md:block md:w-1/2"></div>
                    </div>

                    {/* Step 2 */}
                    <div className="flex flex-col md:flex-row-reverse items-center gap-8 relative">
                        <div className="w-full md:w-1/2 md:text-left">
                            <h4 className="text-xl font-bold mb-2">02. Tumor Mapping (PET/CT)</h4>
                            <p className="text-slate-300">High-resolution imaging captures the exact size, shape, and location of the tumor for precise planning.</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-accent border-4 border-primary z-20 flex-shrink-0"></div>
                        <div className="hidden md:block md:w-1/2"></div>
                    </div>

                    {/* Step 3 */}
                    <div className="flex flex-col md:flex-row items-center gap-8 relative">
                        <div className="w-full md:w-1/2 md:text-right">
                            <h4 className="text-xl font-bold mb-2">03. Robotic Treatment</h4>
                            <p className="text-slate-300">Lie comfortably while the robotic arm delivers precise radiation beams from thousands of angles.</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-accent border-4 border-primary z-20 flex-shrink-0"></div>
                        <div className="hidden md:block md:w-1/2"></div>
                    </div>

                    {/* Step 4 */}
                    <div className="flex flex-col md:flex-row-reverse items-center gap-8 relative">
                        <div className="w-full md:w-1/2 md:text-left">
                            <h4 className="text-xl font-bold mb-2">04. Recovery &amp; Follow-up</h4>
                            <p className="text-slate-300">Return to daily activities immediately. Our team provides continuous monitoring and regular check-ups.</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-accent border-4 border-primary z-20 flex-shrink-0"></div>
                        <div className="hidden md:block md:w-1/2"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
