import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import AboutHero from "../components/about/AboutHero";
import StatsSection from "../components/about/StatsSection";
import HowItWorks from "../components/about/HowItWorks";

export default function About_Us() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        <AboutHero />
        <StatsSection />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}