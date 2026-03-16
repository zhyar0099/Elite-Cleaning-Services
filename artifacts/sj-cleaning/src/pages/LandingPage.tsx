import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { AboutUs } from "@/components/sections/AboutUs"; // This is now Join Us Banner
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <Hero />
        <WhyChooseUs />
        <Services />
        <AboutUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
