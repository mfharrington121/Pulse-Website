import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Play } from "lucide-react";

const clients = [
  {
    name: "Barrett Medical",
    description: "Boosted LinkedIn audience 21x with compelling video content and strategic content marketing",
    logo: "BM"
  },
  {
    name: "OsciLabs",
    description: "Created first ROI calculation and enhanced technical communication",
    logo: "OL"
  },
  {
    name: "Hopforce",
    description: "Enhanced online presence and improved customer engagement",
    logo: "HF"
  }
];

export default function PortfolioSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="portfolio" className="py-20 bg-dark-secondary" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Work</h2>
          <p className="text-xl text-gray-400">Trusted by innovative engineering companies</p>
        </motion.div>

        {/* Client Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {clients.map((client, index) => (
            <motion.div
              key={index}
              className="bg-dark-tertiary p-8 rounded-2xl text-center hover:bg-dark-card transition-all duration-300 group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                boxShadow: "0 20px 40px rgba(255, 77, 109, 0.1)" 
              }}
            >
              <motion.div
                className="w-16 h-16 bg-gradient-to-r from-pulse-pink to-pulse-pink-light rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {client.logo}
              </motion.div>
              <div className="text-2xl font-bold text-pulse-pink mb-2 group-hover:text-pulse-pink-light transition-colors duration-300">
                {client.name}
              </div>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                {client.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Featured Video Section */}
        <motion.div
          className="bg-dark-tertiary rounded-3xl p-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          whileHover={{ scale: 1.02 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Featured Work: Barrett Medical</h3>
          <motion.div
            className="aspect-video bg-dark-primary rounded-2xl flex items-center justify-center mb-6 cursor-pointer group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="text-center">
              <motion.div
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <Play className="w-16 h-16 text-pulse-pink mb-4 group-hover:text-pulse-pink-light transition-colors duration-300" />
              </motion.div>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                Barrett Medical - Product Showcase
              </p>
            </div>
          </motion.div>
          <p className="text-gray-400 text-center">
            Watch how we transformed Barrett Medical's online presence with compelling video content that drove a 250% increase in LinkedIn impressions.
          </p>
        </motion.div>

        {/* Testimonials Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="bg-dark-primary p-8 rounded-2xl max-w-4xl mx-auto">
            <blockquote className="text-xl italic text-gray-300 mb-4">
              "We've done it all: with experiences at device companies like Barrett Medical and OsciLabs our team has brought personality to countless brands."
            </blockquote>
            <p className="text-gray-400">
              Marketing managers are incredibly expensive to hire -- our creatives have produced videos and posts that have driven 250% increase YOY in impressions on LinkedIn.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
