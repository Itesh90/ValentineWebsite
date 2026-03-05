import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import TechnologyHero from "@/components/technology/TechnologyHero";
import FlagshipShowcase from "@/components/technology/FlagshipShowcase";
import DiagnosticArsenal from "@/components/technology/DiagnosticArsenal";

export const metadata = {
    title: "Advanced Technology | Valentis Cancer Hospital",
    description: "We combine top-tier medical expertise with the most advanced robotic and imaging systems available globally.",
};

export default function TechnologyPage() {
    return (
        <div className="bg-background-light font-sans text-primary antialiased">
            <Navigation />

            <main className="min-h-screen">
                <TechnologyHero />
                <FlagshipShowcase />
                <DiagnosticArsenal />

                {/* 5. Final CTA Section */}
                <section className="bg-background-light py-24 px-4 md:px-8 text-center">
                    <div className="max-w-4xl mx-auto bg-primary text-white p-12 md:p-16 rounded-3xl shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                            <span className="material-symbols-outlined text-[150px]">groups</span>
                        </div>
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-black mb-6 font-display">
                                Not sure which technology is right for you?
                            </h2>
                            <p className="text-primary/10 text-lg mb-10 opacity-80">
                                Every patient case at Valentis is reviewed by our multidisciplinary Tumor Board to ensure the most effective technology is selected for your specific needs.
                            </p>
                            <button className="bg-accent text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all shadow-lg hover:-translate-y-1">
                                Request a Tumor Board Review
                            </button>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
            <MobileActionBar />
        </div>
    );
}
