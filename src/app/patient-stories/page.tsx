import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import StoriesFilter from "@/components/patient-stories/StoriesFilter";

export const metadata = {
    title: "Patient Stories | VALENTIS Oncology",
    description: "Real journeys from real patients who found their path to recovery at Valentis Cancer Hospital.",
};

export default function PatientStoriesPage() {
    return (
        <div className="bg-background-light font-sans text-primary">
            <Navigation />

            <main className="min-h-screen">
                {/* Hero Section */}
                <section className="pt-32 pb-16 px-4 md:px-8 max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6 font-display">
                        Stories of Hope & Healing
                    </h1>
                    <p className="text-lg text-primary/70 max-w-2xl mx-auto leading-relaxed">
                        Real journeys from real patients who found their path to recovery at Valentis.
                        Hear how our world-class medical team and state-of-the-art technology change lives.
                    </p>
                </section>

                {/* Filterable Grid Component */}
                <StoriesFilter />
            </main>

            <Footer />
            <MobileActionBar />
        </div>
    );
}
