import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";

export const metadata = {
    title: "Dr. Ajay Kumar | Valenits Cancer Hospital",
    description: "Dr. Ajay Kumar is a pioneering oncologist with a deep-seated commitment to advancing cancer care.",
};

export default function DoctorProfilePage() {
    return (
        <div className="bg-background-light font-sans text-primary antialiased">
            <Navigation />

            <main className="max-w-7xl mx-auto px-4 md:px-8 mt-24 pt-16 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column: Identity Card */}
                    <aside className="lg:col-span-4">
                        <div className="sticky top-32 space-y-6">
                            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-primary/5 p-6">
                                <div className="aspect-4/5 rounded-xl bg-slate-200 mb-6 overflow-hidden">
                                    <img
                                        alt="Dr. Ajay Kumar Professional Headshot"
                                        className="w-full h-full object-cover"
                                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_grtrMR6FToc5A61slEpoOsCIm-TbZZVKtL4gay60u2qkcgBcqTBDxS1hdyqZ8vqOw6JuS8Sk3zvBSwufuaEQ1V-DSjLwJF2lmwB9PeQnYu2wJ17EzMO2bb3JXMhO7R8SdZYlhxQqQ6LYgmmpsEHyJYSja05A61pRMkRs4XITD5HQWfxi5W8iSM7xWr_QsanUHRdjDFy5KoaGA0kjyRi9YAvGws8DIEIH634zOJDFwJJcFdCRr2a-Ld4O3MSxui4kr44b3skK4PUb"
                                    />
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <h2 className="font-display text-2xl font-bold text-primary">Dr. Ajay Kumar</h2>
                                        <p className="text-accent font-semibold">Head of Medical Oncology</p>
                                    </div>
                                    <div className="space-y-3 pt-2">
                                        <div className="flex items-center gap-3 text-primary/60">
                                            <span className="material-symbols-outlined text-accent">workspace_premium</span>
                                            <span className="text-sm font-medium">15+ Years Clinical Experience</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-primary/60">
                                            <span className="material-symbols-outlined text-accent">school</span>
                                            <span className="text-sm font-medium">MD / DM Oncology Specialist</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-primary/60">
                                            <span className="material-symbols-outlined text-accent">location_on</span>
                                            <span className="text-sm font-medium">Valentis Clinic, Meerut</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-3 pt-4">
                                        <button className="w-full bg-primary text-white py-4 rounded-full font-bold hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                                            <span className="material-symbols-outlined text-lg">calendar_month</span>
                                            Book Consultation
                                        </button>
                                        <button className="w-full border border-primary/20 text-primary py-4 rounded-full font-bold hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
                                            <span className="material-symbols-outlined text-lg">question_answer</span>
                                            Ask a Question
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Right Column: Details */}
                    <section className="lg:col-span-8 space-y-10">
                        <div>
                            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">
                                Dr. Ajay Kumar
                            </h1>
                            <div className="border-l-4 border-accent pl-6 py-2 bg-accent/5 rounded-r-xl italic text-lg text-primary/80">
                                "My goal is not just to treat the disease, but to treat the patient with dignity and precision."
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-primary font-display">Professional Journey</h3>
                            <p className="text-primary/70 leading-relaxed text-lg">
                                Dr. Ajay Kumar is a pioneering oncologist with a deep-seated commitment to advancing cancer care. Over his fifteen-year career, he has led multiple clinical trials and implemented cutting-edge therapeutic protocols at Valentis Cancer Hospital. His approach integrates the latest molecular diagnostics with compassionate, patient-centered communication.
                            </p>
                            <p className="text-primary/70 leading-relaxed text-lg">
                                Having completed his specialization at premier medical institutions, Dr. Kumar focuses on multi-disciplinary tumor management. He is widely recognized for his expertise in personalized medicine, ensuring that each treatment plan is as unique as the patient receiving it.
                            </p>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-primary font-display">Clinical Specializations</h3>
                            <div className="flex flex-wrap gap-2">
                                <span className="px-4 py-2 bg-accent/10 text-primary font-semibold rounded-full text-sm border border-accent/20">Chemotherapy</span>
                                <span className="px-4 py-2 bg-accent/10 text-primary font-semibold rounded-full text-sm border border-accent/20">Immunotherapy</span>
                                <span className="px-4 py-2 bg-accent/10 text-primary font-semibold rounded-full text-sm border border-accent/20">Targeted Therapy</span>
                                <span className="px-4 py-2 bg-accent/10 text-primary font-semibold rounded-full text-sm border border-accent/20">Breast Cancer</span>
                                <span className="px-4 py-2 bg-accent/10 text-primary font-semibold rounded-full text-sm border border-accent/20">Lung Cancer</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-2xl font-bold text-primary font-display">Education & Research</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-6 rounded-2xl border border-primary/10 hover:border-accent/50 transition-colors bg-white">
                                    <p className="text-accent font-bold text-sm mb-1">2012</p>
                                    <h4 className="font-bold text-primary text-lg">DM Oncology</h4>
                                    <p className="text-primary/60 text-sm">Tata Memorial Hospital, Mumbai</p>
                                </div>
                                <div className="p-6 rounded-2xl border border-primary/10 hover:border-accent/50 transition-colors bg-white">
                                    <p className="text-accent font-bold text-sm mb-1">2008</p>
                                    <h4 className="font-bold text-primary text-lg">MD General Medicine</h4>
                                    <p className="text-primary/60 text-sm">AIIMS, New Delhi</p>
                                </div>
                            </div>
                        </div>

                        {/* Bento Grid Treatments */}
                        <div className="pt-6 space-y-6">
                            <h3 className="text-2xl font-bold text-primary font-display">Associated Treatments</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="group relative overflow-hidden bg-white p-8 rounded-2xl border border-primary/5 hover:shadow-md transition-all h-64 flex flex-col justify-end">
                                    <div className="absolute top-6 left-6 size-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                                        <span className="material-symbols-outlined">biotech</span>
                                    </div>
                                    <h4 className="text-xl font-bold text-primary mb-2">Immunotherapy</h4>
                                    <p className="text-primary/60 text-sm leading-relaxed">Harnessing the body's natural defenses to target tumor cells.</p>
                                </div>

                                <div className="group relative overflow-hidden bg-white p-8 rounded-2xl border border-primary/5 hover:shadow-md transition-all h-64 flex flex-col justify-end">
                                    <div className="absolute top-6 left-6 size-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                                        <span className="material-symbols-outlined">vital_signs</span>
                                    </div>
                                    <h4 className="text-xl font-bold text-primary mb-2">Targeted Care</h4>
                                    <p className="text-primary/60 text-sm leading-relaxed">Precision medicine using genetic markers for better outcomes.</p>
                                </div>

                                <div className="group relative overflow-hidden bg-white p-8 rounded-2xl border border-primary/5 hover:shadow-md transition-all h-64 flex flex-col justify-end">
                                    <div className="absolute top-6 left-6 size-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                                        <span className="material-symbols-outlined">health_metrics</span>
                                    </div>
                                    <h4 className="text-xl font-bold text-primary mb-2">Chemotherapy</h4>
                                    <p className="text-primary/60 text-sm leading-relaxed">Standard and advanced protocols for curative treatment.</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            <Footer />
            <MobileActionBar />
        </div>
    );
}
