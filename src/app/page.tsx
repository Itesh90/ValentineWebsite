import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AiSearch from "@/components/AiSearch";
import SpecialitiesGrid from "@/components/SpecialitiesGrid";
import TechTrust from "@/components/TechTrust";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <Hero />
        <AiSearch />
        <SpecialitiesGrid />
        <TechTrust />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
