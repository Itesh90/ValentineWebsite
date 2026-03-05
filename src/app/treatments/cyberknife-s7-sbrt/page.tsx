import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import TreatmentHero from "@/components/treatments/TreatmentHero";
import TreatmentBenefits from "@/components/treatments/TreatmentBenefits";
import PatientJourney from "@/components/treatments/PatientJourney";
import TreatmentSpecialists from "@/components/treatments/TreatmentSpecialists";
import TreatmentFAQ from "@/components/treatments/TreatmentFAQ";

export const metadata = {
    title: "Cyberknife S7 SBRT | VALENTIS Oncology",
    description: "Experience the next generation of robotic radiation therapy.",
};

export default function CyberknifeTreatmentPage() {
    return (
        <>
            <Navigation />
            <main>
                <TreatmentHero />
                <TreatmentBenefits />
                <PatientJourney />
                <TreatmentSpecialists />
                <TreatmentFAQ />
            </main>
            <Footer />
            <MobileActionBar />
        </>
    );
}
