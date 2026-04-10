import { motion } from "framer-motion";

const caseStudies = [
  {
    id: "barrett-video",
    company: "BARRETT MEDICAL",
    title: "21x linkedin growth in 6 months",
    description: "transformed their social presence with consistent video content that showcased surgical robotics innovation.",
    type: "VIDEO STRATEGY"
  },
  {
    id: "hopforce-gtm",
    company: "HOPFORCE",
    title: "complete GTM strategy launch",
    description: "built go-to-market strategy from scratch for patient pre-admission calculator serving nursing facilities.",
    type: "STRATEGY"
  },
  {
    id: "barrett-web",
    company: "BARRETT MEDICAL",
    title: "ai-powered quote system",
    description: "developed intelligent website with automated quote generation that streamlined enterprise sales process.",
    type: "WEB DEVELOPMENT"
  },
  {
    id: "homeoutside-plan",
    company: "HOME OUTSIDE",
    title: "500k download target plan",
    description: "created comprehensive marketing plan for world-renowned landscape design app expansion.",
    type: "MARKETING PLAN"
  }
];

export default function CaseStudiesSection() {
  return (
    <section className="py-32 px-4 md:px-16 glass-section-light">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-2 lowercase tracking-tight text-[var(--text-dark)]">
          real <span className="text-[var(--accent-red)] font-semibold">results.</span>
        </h2>
        <p className="text-lg text-[var(--text-dark)]/60 lowercase tracking-wide font-normal mb-16">
          work that moved the needle for our clients.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {caseStudies.map((study, index) => (
          <motion.div
            key={study.id}
            className="relative h-96 overflow-hidden cursor-pointer rounded-2xl glass-card"
            style={{ boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ 
              y: -8,
              borderColor: "var(--accent-red)",
              boxShadow: "0 20px 50px rgba(255, 77, 77, 0.12)"
            }}
            data-testid={`card-case-study-${study.id}`}
          >
            <div 
              className="absolute inset-0 transition-all duration-400"
              style={{
                background: "linear-gradient(135deg, rgba(255, 77, 77, 0.08), rgba(0, 212, 255, 0.08))"
              }}
            />
            
            <div className="relative z-[2] p-12 h-full flex flex-col justify-end">
              <span className="text-xs uppercase tracking-[2px] text-[var(--accent-red)] font-semibold mb-4">
                {study.company}
              </span>
              
              <h3 className="text-2xl md:text-3xl font-semibold mb-3 lowercase tracking-tight text-[var(--text-dark)]">
                {study.title}
              </h3>
              
              <p className="text-sm text-[var(--text-dark)]/65 leading-relaxed mb-6">
                {study.description}
              </p>
              
              <span className="text-xs uppercase tracking-[1px] text-[var(--text-dark)]/50 font-semibold mt-auto">
                {study.type}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
