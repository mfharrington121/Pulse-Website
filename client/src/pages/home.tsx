import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ClientsSection from "@/components/clients-section";
import VideosSection from "@/components/videos-section";
import AboutSection from "@/components/about-section";
import FAQsSection from "@/components/faqs-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <ClientsSection />
      <VideosSection />
      <AboutSection />
      <FAQsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
