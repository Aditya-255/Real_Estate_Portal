import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import AboutHero from "./AboutHero";
import StatsSection from "./StatsSection";
import HowItWorks from "./HowItWorks";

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