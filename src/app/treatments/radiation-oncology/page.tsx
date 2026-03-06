import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata = {
    title: "Radiation Oncology | Valentis Cancer Hospital",
    description: "Cutting-edge robotic radiation oncology at Valentis.",
};

export default function RadiationOncologyPage() {
    return (
        <div className="bg-background-light font-sans text-primary antialiased min-h-screen flex flex-col">
            <Navigation />
            <main className="flex-1 w-full pt-32 pb-24">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="flex items-center gap-2 text-sm font-semibold text-primary/60 mb-6 font-display">
                        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
                        <ChevronRight className="w-4 h-4" />
                        <Link href="/treatments" className="hover:text-accent transition-colors">Services</Link>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-primary">Radiation Oncology</span>
                    </div>

                    <div className="max-w-3xl mb-12">
                        <span className="inline-block text-accent font-bold tracking-[0.2em] text-xs mb-4 uppercase">
                            Core Specialty
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black text-primary leading-tight font-display mb-6">
                            Radiation Oncology
                        </h1>
                        <p className="text-lg md:text-xl text-primary/70 leading-relaxed">
                            Housing India's first Cyberknife S7 and the Radixact Helical Tomotherapy systems to administer sub-millimeter precision radiation to difficult cancers, minimizing damage to surrounding healthy tissue.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-primary/5 shadow-sm">
                        <h2 className="text-2xl font-bold font-display text-primary mb-4">Under Development</h2>
                        <p className="text-primary/70">Detailed treatment protocols, specialist information, and patient journeys for this department are currently being mapped to this page.</p>
                    </div>
                </div>
            </main>
            <Footer />
            <MobileActionBar />
        </div>
    );
}
