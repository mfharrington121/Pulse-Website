import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import FlipButton from "./flip-button";
import placeholderBg from "@assets/Screenshot_2026-02-21_at_7.43.23_PM_1771721061748.webp";

export default function HeroSection() {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [iframeMounted, setIframeMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIframeMounted(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleIframeLoad = () => {
    setTimeout(() => {
      setVideoLoaded(true);
    }, 500);
  };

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
  };

  return (
    <section
      id="home"
      className="min-h-[85vh] flex flex-col justify-center relative overflow-hidden pt-24 px-4 md:px-16"
    >
      <div className="absolute inset-0 z-0 overflow-hidden" style={{ filter: "blur(8px)", backgroundColor: "#7a6e63" }}>
        <img
          src={placeholderBg}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2"
        />
        {iframeMounted && (
          <iframe
            src="https://www.youtube.com/embed/RcYfI9NWmec?autoplay=1&mute=1&loop=1&playlist=RcYfI9NWmec&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1"
            title="Background video"
            className="absolute top-1/2 left-1/2 w-[177.78vh] min-w-full h-[56.25vw] min-h-full -translate-x-1/2 -translate-y-1/2"
            style={{
              border: 0,
              pointerEvents: "none",
              opacity: videoLoaded ? 0.99 : 0,
              transition: "opacity 1s ease-in-out"
            }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={handleIframeLoad}
          />
        )}
      </div>
      
      <div 
        className="absolute inset-0 bg-white/50 z-[1]"
      />
      
      <div 
        className="absolute -top-1/2 -right-1/3 w-[800px] h-[800px] rounded-full z-[1] animate-float"
        style={{
          background: "radial-gradient(circle, rgba(255, 77, 77, 0.15), transparent 70%)"
        }}
      />
      <div 
        className="absolute -bottom-2/5 -left-1/5 w-[600px] h-[600px] rounded-full z-[1] animate-float-reverse"
        style={{
          background: "radial-gradient(circle, rgba(0, 212, 255, 0.1), transparent 70%)"
        }}
      />

      <motion.div 
        className="relative z-[2] max-w-[1000px]"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-6xl lg:text-[5.5rem] xl:text-[6.5rem] 2xl:text-[7.5rem] font-light leading-[1.1] tracking-tight mb-6 lowercase text-[var(--text-dark)]">
          bring your{" "}
          <span className="text-[var(--accent-red)] font-semibold inline-block">
            engineering to life
          </span>
        </h1>

        <p className="text-lg md:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl font-normal text-[var(--text-dark)]/75 mb-12 max-w-[1200px] lowercase tracking-wide leading-relaxed">
          videography + marketing for medtech firms
        </p>

        <FlipButton onClick={() => scrollToSection("contact")} size="large" />
      </motion.div>
    </section>
  );
}
