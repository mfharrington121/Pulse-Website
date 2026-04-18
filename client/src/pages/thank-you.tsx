import { motion } from "framer-motion";
import { Link } from "wouter";
import thankYouImage from "@assets/download_1765086068908.webp";

export default function ThankYou() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <motion.div
        className="max-w-2xl w-full text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="mb-8 rounded-2xl overflow-hidden shadow-xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <img 
            src={thankYouImage} 
            alt="Pulse team at work" 
            className="w-full h-auto"
          />
        </motion.div>

        <motion.h1 
          className="text-4xl md:text-5xl lg:text-6xl font-light lowercase tracking-tight text-[var(--text-dark)] mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          thank <span className="text-[var(--accent-red)] font-semibold">you.</span>
        </motion.h1>

        <motion.p 
          className="text-lg md:text-xl text-[var(--text-dark)]/70 lowercase mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          we'll connect soon.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link 
            href="/"
            className="inline-block bg-[var(--accent-red)] text-white px-8 py-4 rounded-full font-semibold lowercase tracking-wide transition-all duration-75 hover:bg-[#ff3333] hover:shadow-lg"
            data-testid="link-back-home"
          >
            back to home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
