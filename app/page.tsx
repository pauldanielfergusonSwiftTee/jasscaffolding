import AboutPreview from "@/components/AboutPreview";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MobileCallButton from "@/components/MobileCallButton";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import StatsBar from "@/components/StatsBar";

export default function Home() {
  return (
    <main className="bg-[#0F1113]">
      <Header />
      <Hero />
      <StatsBar />
      <Services />
      <Projects />
      <AboutPreview />
      <ContactCTA />
      <Footer />
      <MobileCallButton />
    </main>
  );
}