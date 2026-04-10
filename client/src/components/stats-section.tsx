import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  {
    value: "250%",
    label: "Increase in LinkedIn Impressions",
    description: "YOY growth for our clients"
  },
  {
    value: "40+",
    label: "Videos Created",
    description: "Professional content delivered"
  },
  {
    value: "7",
    label: "Clients in 6 Months",
    description: "Rapid business expansion"
  }
];

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="py-20 bg-dark-secondary" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, staggerChildren: 0.2 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-8 bg-dark-tertiary rounded-2xl hover:bg-dark-card hover-fast group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.05, 
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)" 
              }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="text-4xl font-bold text-pulse-pink mb-2"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-gray-300 font-medium mb-1">{stat.label}</div>
              <div className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors duration-300">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
