import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import maxPhoto from "@assets/Screenshot_2025-12-06_at_11.22.13_PM_1765081382703.webp";
import jacksonPhoto from "@assets/1762381158656_1765081625743.webp";
import jakePhoto from "@assets/1737410227369_1765081647908.webp";
import quinnPhoto from "@assets/1761504500925_1765081679470.webp";

const teamMembers = [
  {
    name: "jackson",
    role: "videographer",
    photo: jacksonPhoto,
    linkedin: "https://www.linkedin.com/in/jackson-kiefer-5a3173245/"
  },
  {
    name: "quinn",
    role: "videographer",
    photo: quinnPhoto,
    linkedin: "https://www.linkedin.com/in/quinn-sobieraj-a42113234/"
  },
  {
    name: "jake",
    role: "editor",
    photo: jakePhoto,
    linkedin: "https://www.linkedin.com/in/jake-boudreau-666929347/"
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-12 md:py-16 px-4 md:px-16 glass-section">
      <div className="flex">
        <motion.div
          className="hidden md:flex flex-col items-center mr-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[2px] text-[var(--accent-red)] font-semibold writing-vertical rotate-180">
            about the team
          </span>
          <motion.div 
            className="w-[2px] bg-[var(--accent-red)] mt-4 flex-1"
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          />
        </motion.div>

        <div className="flex-1">
          <motion.div
            className="md:hidden mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-xs uppercase tracking-[2px] text-[var(--accent-red)] font-semibold block">
              about the team
            </span>
          </motion.div>

          <div className="flex flex-col xl:flex-row gap-6 xl:gap-8 xl:items-stretch">
            <motion.div
              className="w-full xl:flex-1 glass-card p-6 md:p-8 lg:p-10 rounded-2xl"
              style={{ boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
                <motion.a
                  href="https://www.linkedin.com/in/mharrington21/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-56 lg:w-72 xl:w-80 2xl:w-96 aspect-square rounded-xl overflow-hidden flex-shrink-0 cursor-pointer relative group transition-all duration-75"
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.08 }
                  }}
                  data-testid="card-founder"
                >
                  <img 
                    src={maxPhoto} 
                    alt="Max - Founder"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute bottom-3 right-3">
                    <ArrowUpRight className="w-5 h-5 text-white/80" />
                  </div>
                </motion.a>

                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-semibold lowercase tracking-tight text-[var(--text-dark)] mb-2">
                    max
                  </h3>
                  <p className="text-sm md:text-base lg:text-lg xl:text-xl text-[var(--accent-red)] font-medium lowercase tracking-wide mb-4">
                    founder
                  </p>
                  <p className="text-sm md:text-base lg:text-lg xl:text-xl 2xl:text-2xl text-[var(--text-dark)]/70 leading-relaxed">
                    hi! i'm a biomedical engineer turned medtech marketer. i studied biomedical engineering at tufts, and i'm accepted to mit sloan's deferred mba program. i founded <motion.span 
                      className="font-bold cursor-pointer inline-block"
                      style={{ background: "linear-gradient(135deg, #e8a4c4 0%, #b8a4d9 50%, #7ec8e3 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
                      whileHover={{ scale: 1.1, transition: { duration: 0.075 } }}
                      whileTap={{ scale: [1, 1.15, 1, 1.1, 1], transition: { duration: 0.4 } }}
                    >pulse</motion.span> to highlight the stories behind our clients' products.
                  </p>
                  
                  <div className="flex items-center gap-3 mt-6 flex-wrap">
                    <motion.a
                      href="/portfolio"
                      onClick={() => window.scrollTo(0, 0)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--accent-red)] hover:bg-[#ff3333] text-white text-sm xl:text-base font-semibold lowercase tracking-wide rounded-lg transition-all duration-75"
                      whileHover={{ scale: 1.02 }}
                    >
                      see my portfolio
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.a>
                    <motion.a
                      href="https://www.linkedin.com/in/mharrington21"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-3 rounded-lg transition-all duration-75 border border-[var(--accent-red)] text-[var(--accent-red)] hover:bg-[var(--accent-red)]/5"
                      whileHover={{ scale: 1.02 }}
                      data-testid="link-linkedin-max"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/>
                      </svg>
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-3 xl:grid-cols-2 gap-3 md:gap-4 xl:w-72 2xl:w-80 flex-shrink-0 xl:auto-rows-fr">
            {teamMembers.map((member, index) => (
              <motion.a
                key={member.name}
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-square xl:aspect-auto rounded-xl overflow-hidden cursor-pointer group transition-all duration-75"
                style={{ boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -12,
                  scale: 1.02,
                  boxShadow: "0 25px 60px rgba(255, 77, 77, 0.2)",
                  transition: { duration: 0.08 }
                }}
                data-testid={`card-team-${member.name}`}
              >
                {member.photo ? (
                  <img 
                    src={member.photo} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[var(--accent-red)] to-[var(--accent-alt)] flex items-center justify-center">
                    <span className="text-4xl md:text-5xl font-bold text-white uppercase">
                      {member.name.charAt(0)}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-br from-[rgba(255,77,77,0.1)] to-[rgba(0,212,255,0.1)] opacity-0 group-hover:opacity-100 transition-opacity duration-75" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 flex items-end justify-between">
                  <div>
                    <span className="text-white text-sm md:text-base lg:text-lg xl:text-xl 2xl:text-2xl font-semibold lowercase tracking-wide block">
                      {member.name}
                    </span>
                    <span className="text-white/70 text-[10px] md:text-xs lg:text-sm xl:text-base lowercase tracking-wide">
                      {member.role}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-white/80" />
                </div>
              </motion.a>
            ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
