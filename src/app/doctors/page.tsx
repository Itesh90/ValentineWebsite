import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import TreatmentSpecialists from "@/components/treatments/TreatmentSpecialists";

export const metadata = {
    title: "Our Doctors | Valentis Cancer Hospital",
    description: "Meet the renowned oncologists and medical experts leading the fight against cancer at Valentis.",
};

export default function DoctorsDirectoryPage() {
    return (
        <div className="bg-background-light font-sans text-primary antialiased min-h-screen flex flex-col">
            <Navigation />

            <main className="flex-1 w-full pt-32 pb-12">
                <div className="max-w-7xl mx-auto px-4 md:px-8 text-center mb-0">
                    <span className="inline-block text-accent font-bold tracking-[0.2em] text-xs mb-4 uppercase">
                        Medical Excellence
                    </span>
                    <h1 className="text-4xl md:text-6xl font-black text-primary leading-tight font-display mb-6">
                        Meet Our <span className="text-accent">Specialists</span>
                    </h1>
                    <p className="text-slate-500 text-lg md:text-xl max-w-3xl mx-auto">
                        A multidisciplinary team of globally trained oncologists dedicated to offering personalized, compassionate, and cutting-edge cancer care.
                    </p>
                </div>

                {/* Reusing the TreatmentSpecialists component as the primary rendering engine for Doctor cards */}
                <div className="mt-0">
                    <TreatmentSpecialists />
                </div>
            </main>

            <Footer />
            <MobileActionBar />
        </div>
    );
}
