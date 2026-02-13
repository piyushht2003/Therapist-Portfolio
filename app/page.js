import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SplitIntro from "@/components/SplitIntro";
import Specialties from "@/components/Specialties";
import SupportSection from "@/components/SupportSection";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Background from "@/components/Background";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Office from "@/components/Office";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SplitIntro />
      <SupportSection />
      <Specialties />
      <Office />
      <About />
      <FAQ />
      <Background />
      <CTA />
      <Footer />
    </>
  );
}
