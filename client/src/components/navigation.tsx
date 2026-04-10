import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import FlipButton from "./flip-button";
import gearLogo from "@assets/gearlogo_1765086241467.png";
import gaussianBg from "@assets/guassian_1765086281577.png";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 px-4 md:px-16 py-6 transition-all duration-300 ${
        isScrolled ? "shadow-sm" : ""
      }`}
      style={{ 
        backgroundImage: `url(${gaussianBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderBottom: "1px solid rgba(255, 255, 255, 0.3)"
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div 
        className="absolute inset-0 bg-white/50 backdrop-blur-md"
        style={{ zIndex: -1 }}
      />
      <div className="flex justify-between items-center">
        <motion.div 
          className="cursor-pointer flex items-center gap-3"
          onClick={() => scrollToSection("home")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          data-testid="button-logo-home"
        >
          <img src={gearLogo} alt="Pulse Logo" className="h-8 w-auto" />
          <span className="text-3xl font-normal tracking-widest lowercase text-[var(--text-dark)]">
            pulse<span className="text-[var(--accent-red)] font-semibold">.</span>
          </span>
        </motion.div>

        <div className="hidden md:flex items-center gap-10">
          <motion.button
            onClick={() => scrollToSection("work")}
            className="text-[var(--text-dark)] text-base lowercase tracking-wide font-medium relative transition-all duration-75"
            whileHover={{ y: -2, transition: { duration: 0.075 } }}
            whileTap={{ y: 0 }}
            data-testid="button-work-nav"
          >
            clients
          </motion.button>

          <motion.button
            onClick={() => scrollToSection("videos")}
            className="text-[var(--text-dark)] text-base lowercase tracking-wide font-medium relative transition-all duration-75"
            whileHover={{ y: -2, transition: { duration: 0.075 } }}
            whileTap={{ y: 0 }}
            data-testid="button-videos-nav"
          >
            videos
          </motion.button>

          <motion.button
            onClick={() => scrollToSection("about")}
            className="text-[var(--text-dark)] text-base lowercase tracking-wide font-medium relative transition-all duration-75"
            whileHover={{ y: -2, transition: { duration: 0.075 } }}
            whileTap={{ y: 0 }}
            data-testid="button-about-nav"
          >
            about
          </motion.button>

          <motion.button
            onClick={() => scrollToSection("faqs")}
            className="text-[var(--text-dark)] text-base lowercase tracking-wide font-medium relative transition-all duration-75"
            whileHover={{ y: -2, transition: { duration: 0.075 } }}
            whileTap={{ y: 0 }}
            data-testid="button-faq-nav"
          >
            faq
          </motion.button>

          <FlipButton onClick={() => scrollToSection("contact")} size="small" />
        </div>

        <button
          className="md:hidden text-[var(--text-dark)] hover:text-[var(--accent-red)] transition-colors duration-300"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden bg-white/95 backdrop-blur-xl mt-4 rounded-2xl p-6"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("work")}
                className="text-[var(--text-dark)] text-left text-lg lowercase tracking-wide font-medium py-2"
                data-testid="button-work-mobile"
              >
                clients
              </button>

              <button
                onClick={() => scrollToSection("videos")}
                className="text-[var(--text-dark)] text-left text-lg lowercase tracking-wide font-medium py-2"
                data-testid="button-videos-mobile"
              >
                videos
              </button>

              <button
                onClick={() => scrollToSection("about")}
                className="text-[var(--text-dark)] text-left text-lg lowercase tracking-wide font-medium py-2"
                data-testid="button-about-mobile"
              >
                about
              </button>

              <button
                onClick={() => scrollToSection("faqs")}
                className="text-[var(--text-dark)] text-left text-lg lowercase tracking-wide font-medium py-2"
                data-testid="button-faq-mobile"
              >
                faq
              </button>

              <div className="mt-2">
                <FlipButton onClick={() => scrollToSection("contact")} size="small" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
