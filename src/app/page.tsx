import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import InlineBookingForm from "@/components/InlineBookingForm";
import HospitalIntro from "@/components/HospitalIntro";
import SpecialitiesGrid from "@/components/SpecialitiesGrid";
import TechTrust from "@/components/TechTrust";
import HomepageFAQ from "@/components/HomepageFAQ";
import PatientStories from "@/components/PatientStories";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 overflow-hidden">
        <Hero />
        <InlineBookingForm />
        <HospitalIntro />
        <SpecialitiesGrid />
        <TechTrust />
        <HomepageFAQ />
      </main>
      <PatientStories hideHero />
      <Footer />
      <MobileActionBar />
    </>
  );
}
