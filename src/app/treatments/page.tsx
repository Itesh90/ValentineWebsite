import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import SpecialitiesGrid from "@/components/SpecialitiesGrid";

export const metadata = {
    title: "Treatments & Services | Valentis Cancer Hospital",
    description: "Explore our comprehensive directory of oncology treatments and specializations.",
};

export default function TreatmentsDirectoryPage() {
    return (
        <div className="bg-background-light font-sans text-primary antialiased min-h-screen flex flex-col">
            <Navigation />

            <main className="flex-1 w-full pt-32 pb-12">
                <div className="max-w-7xl mx-auto px-4 md:px-8 text-center mb-0">
                    <span className="inline-block text-accent font-bold tracking-[0.2em] text-xs mb-4 uppercase">
                        Comprehensive Care
                    </span>
                    <h1 className="text-4xl md:text-6xl font-black text-primary leading-tight font-display mb-6">
                        Departments &amp; <span className="text-accent">Specialties</span>
                    </h1>
                    <p className="text-slate-500 text-lg md:text-xl max-w-3xl mx-auto">
                        From advanced robotic surgery to targeted immunotherapy, we provide end-to-end oncology care across all major disciplines under one roof.
                    </p>
                </div>

                {/* Reusing SpecialitiesGrid as the anchor component for the treatments landing page */}
                <div className="mt-8">
                    <SpecialitiesGrid />
                </div>
            </main>

            <Footer />
            <MobileActionBar />
        </div>
    );
}
