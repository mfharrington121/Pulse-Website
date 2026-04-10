import { motion } from "framer-motion";
import { SiLinkedin } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="py-16 px-4 md:px-16 bg-white/70 backdrop-blur-xl border-t border-white/50 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        <p className="text-sm lg:text-base xl:text-lg text-[var(--text-dark)]/60 lowercase tracking-wide">
          pulse marketing | social media + marketing for medtech firms
        </p>
        <p className="text-sm lg:text-base xl:text-lg text-[var(--text-dark)]/60 lowercase tracking-wide">
          max@pulse-marketing.org
        </p>
        <div className="flex items-center justify-center gap-6">
          <a 
            href="https://www.linkedin.com/in/mharrington21/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm lg:text-base xl:text-lg text-[var(--text-dark)]/60 hover:text-[#0077b5] transition-colors duration-75"
            data-testid="link-max-linkedin"
          >
            <SiLinkedin className="w-4 h-4 lg:w-5 lg:h-5" />
            <span className="lowercase">max</span>
          </a>
          <a 
            href="https://www.linkedin.com/company/pulseengineering" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm lg:text-base xl:text-lg text-[var(--text-dark)]/60 hover:text-[#0077b5] transition-colors duration-75"
            data-testid="link-company-linkedin"
          >
            <SiLinkedin className="w-4 h-4 lg:w-5 lg:h-5" />
            <span className="lowercase">pulse marketing</span>
          </a>
        </div>
        <p className="text-sm lg:text-base xl:text-lg text-[var(--text-dark)]/60 lowercase tracking-wide">
          2025 pulse marketing. all rights reserved.
        </p>
      </motion.div>
    </footer>
  );
}
