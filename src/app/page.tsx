import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StickyButtons from "@/components/layout/StickyButtons";

import HeroSection from "@/components/sections/Hero";
import AboutSection from "@/components/sections/About";
import GuestSection from "@/components/sections/Guest";
import HighlightsSection from "@/components/sections/Highlights";
import WhyAttendSection from "@/components/sections/WhyAttend";
import TicketSection from "@/components/sections/Ticket";
import SponsorshipSection from "@/components/sections/Sponsorship";
import GallerySection from "@/components/sections/Gallery";
import FAQSection from "@/components/sections/FAQ";
import ContactSection from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="bg-[#0A0A0A] min-h-[100dvh] text-white selection:bg-[#D4AF37] selection:text-[#0A0A0A]">
      <Navbar />
      
      <HeroSection />
      <AboutSection />
      <GuestSection />
      <HighlightsSection />
      <WhyAttendSection />
      <TicketSection />
      <SponsorshipSection />
      <GallerySection />
      <FAQSection />
      <ContactSection />
      
      <Footer />
      <StickyButtons />
    </main>
  );
}
