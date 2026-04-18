import { motion } from "framer-motion";
import barrettLogo from "@assets/barrett_medical_logo_1754171444254.webp";
import hopforceLogo from "@assets/hopforce_logo_1754171404394.webp";
import homeOutsideLogo from "@assets/HOlogo_1754171623338.webp";

export default function ClientPortfolioSection() {
  return (
    <section className="py-20 bg-dark-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Client Portfolio</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Trusted by leading engineering and healthcare companies
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            className="relative group bg-dark-secondary rounded-2xl p-6 hover:bg-dark-tertiary hover-fast cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex flex-col items-center text-center">
              <img
                src={barrettLogo}
                alt="Barrett Medical Logo"
                className="w-16 h-16 object-contain mb-4 rounded-lg"
              />
              <h3 className="text-lg font-bold text-pulse-pink mb-2">Barrett Medical</h3>
              <p className="text-sm text-gray-400">
                21x LinkedIn growth, AI-powered quote system, $20B+ enterprise sales
              </p>
            </div>
          </motion.div>

          <motion.div
            className="relative group bg-dark-secondary rounded-2xl p-6 hover:bg-dark-tertiary hover-fast cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex flex-col items-center text-center">
              <img
                src={hopforceLogo}
                alt="HopForce Logo"
                className="w-16 h-16 object-contain mb-4 rounded-lg"
              />
              <h3 className="text-lg font-bold text-pulse-pink mb-2">HopForce</h3>
              <p className="text-sm text-gray-400">
                GTM strategy for patient pre-admission calculator serving 20+ US nursing facilities
              </p>
            </div>
          </motion.div>

          <motion.div
            className="relative group bg-dark-secondary rounded-2xl p-6 hover:bg-dark-tertiary hover-fast cursor-pointer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex flex-col items-center text-center">
              <img
                src={homeOutsideLogo}
                alt="Home Outside Logo"
                className="w-16 h-16 object-contain mb-4 rounded-lg"
              />
              <h3 className="text-lg font-bold text-pulse-pink mb-2">Home Outside</h3>
              <p className="text-sm text-gray-400">
                GTM plan for world-renowned landscape designer targeting 500k app downloads
              </p>
            </div>
          </motion.div>
        </div>

        {/* Featured Video Section */}
        <motion.div
          className="mt-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h3 className="text-3xl font-bold text-center mb-8">Featured Work: Barrett Medical</h3>
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://www.youtube.com/embed/ooJbWNNDRas"
              title="Barrett Medical - Pulse Marketing Video Production"
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <p className="text-gray-400 text-center mt-6 text-lg">
            See how we helped Barrett Medical showcase their innovative medical devices through compelling video content that drove 21x LinkedIn growth.
          </p>
        </motion.div>
      </div>
    </section>
  );
}