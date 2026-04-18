import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import barrettLogo from "@assets/barrettlogo_1765079924667.webp";
import hopforceLogo from "@assets/hopforce_logo_1765079627533.webp";
import homeoutsideLogo from "@assets/Homeoutsidelogo_1765079927060.webp";

const clients = [
  {
    id: "barrett",
    logo: barrettLogo,
    title: "barrett medical",
    titleColor: "text-[#3b5998]",
    description: "2X revenue in 2 years.",
    tags: ["website", "video", "linkedin", "graphics"],
    tagClass: "bg-[rgba(59,89,152,0.1)] text-[#3b5998]",
    website: "https://barrett.com"
  },
  {
    id: "hopforce",
    logo: hopforceLogo,
    title: "Hopforce",
    titleColor: "text-[var(--accent-gold)]",
    description: "newsletter sent to 50k readers.",
    tags: ["email", "video", "written"],
    tagClass: "bg-[rgba(255,165,0,0.1)] text-[var(--accent-gold)]",
    website: "https://pdpm-calc.com"
  },
  {
    id: "homeoutside",
    logo: homeoutsideLogo,
    title: "home outside",
    titleColor: "text-[#7cb342]",
    description: "built GTM plan.",
    tags: ["strategy", "video", "ghostwriting"],
    tagClass: "bg-[rgba(124,179,66,0.1)] text-[#7cb342]",
    website: "https://homeoutside.com"
  }
];

export default function ClientsSection() {
  return (
    <section id="work" className="py-12 md:py-16 px-4 md:px-16 glass-section relative">
      <div className="flex">
        <motion.div
          className="hidden md:flex flex-col items-center mr-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[2px] text-[var(--accent-red)] font-semibold writing-vertical rotate-180">
            who we work with
          </span>
          <motion.div 
            className="w-[2px] bg-[var(--accent-red)] mt-4"
            initial={{ height: 0 }}
            whileInView={{ height: 200 }}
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
              who we work with
            </span>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 lg:gap-10">
            {clients.map((client, index) => (
              <motion.div
                key={client.id}
                className="glass-card p-5 md:p-6 lg:p-10 rounded-xl md:rounded-2xl cursor-pointer relative overflow-hidden group transition-all duration-75"
                style={{ boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)" }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -12,
                  scale: 1.02,
                  boxShadow: "0 25px 60px rgba(255, 77, 77, 0.2)",
                  transition: { duration: 0.08 }
                }}
                onClick={() => window.open(client.website, '_blank')}
                data-testid={`card-client-${client.id}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[rgba(255,77,77,0.1)] to-[rgba(0,212,255,0.1)] opacity-0 group-hover:opacity-100 transition-opacity duration-75" />
                <div className="absolute inset-0 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-75" />
                <div className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-all duration-150 group-hover:left-full" />
                
                <div className="relative z-10">
                  <img 
                    src={client.logo} 
                    alt={client.title}
                    className="h-12 md:h-12 lg:h-16 xl:h-20 2xl:h-24 w-auto object-contain mb-3 md:mb-4 lg:mb-6"
                  />
                  
                  <h3 className={`text-base md:text-base lg:text-xl xl:text-2xl 2xl:text-3xl font-semibold mb-2 md:mb-2 lg:mb-3 lowercase tracking-wide ${client.titleColor} flex items-center gap-1`}>
                    {client.title}
                    <ArrowUpRight className="w-4 h-4 md:w-4 md:h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6" />
                  </h3>
                  
                  <p className="text-sm md:text-sm lg:text-base xl:text-lg 2xl:text-xl text-[var(--text-dark)]/70 leading-relaxed mb-4 md:mb-4 lg:mb-6">
                    {client.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 md:gap-2 lg:gap-3">
                    {client.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`text-xs md:text-xs lg:text-sm xl:text-base px-3 md:px-3 lg:px-4 xl:px-5 py-1.5 md:py-1.5 lg:py-2 xl:py-2.5 rounded-full lowercase tracking-wide ${client.tagClass}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
