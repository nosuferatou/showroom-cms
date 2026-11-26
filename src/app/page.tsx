import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedCatalog } from "@/components/sections/FeaturedCatalog";
import { NewsSection } from "@/components/sections/NewsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F4F4F2]">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedCatalog />
        <NewsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
