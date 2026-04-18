import { motion } from "framer-motion";
import { Play } from "lucide-react";
import FlipButton from "./flip-button";
import barrettThumbnail from "@assets/Screenshot_2025-12-06_at_2.57.44_PM_1765078517226.webp";
import hopforceThumbnail from "@assets/Screenshot_2025-12-06_at_10.34.10_PM_1765078525238.webp";
import homeoutsideThumbnail from "@assets/Screenshot_2025-12-06_at_10.34.48_PM_1765078525237.webp";

const videos = [
  {
    id: "barrett-testimonial",
    duration: "1:30",
    title: "donna's testimonial",
    company: "Barrett Medical",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7335093467930386432",
    thumbnail: barrettThumbnail
  },
  {
    id: "hopforce-hipps",
    duration: "1:00",
    title: "hipps code in 60s",
    company: "HopForce",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7328124263503179777",
    thumbnail: hopforceThumbnail
  },
  {
    id: "homeoutside-trees",
    duration: "1:00",
    title: "planting shade trees",
    company: "Home Outside",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7329174830866432001",
    thumbnail: homeoutsideThumbnail
  }
];

export default function VideosSection() {
  const handleVideoClick = (link: string) => {
    window.open(link, '_blank');
  };

  return (
    <section id="videos" className="py-12 md:py-16 px-4 md:px-16 bg-[rgba(200,200,200,0.15)]">
      <div className="flex">
        <motion.div
          className="hidden md:flex flex-col items-center mr-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[2px] text-[var(--accent-red)] font-semibold writing-vertical rotate-180">
            featured videos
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
            <h2 className="text-4xl font-light lowercase tracking-tight text-[var(--text-dark)]">
              featured <span className="text-[var(--accent-red)] font-semibold">videos.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-3 gap-3 md:gap-6 lg:gap-8">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                className="glass-card overflow-hidden cursor-pointer rounded-xl group transition-all duration-75"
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
                onClick={() => handleVideoClick(video.link)}
                data-testid={`card-video-${video.id}`}
              >
                <div 
                  className="w-full aspect-video flex items-center justify-center relative overflow-hidden"
                >
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-75 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-75" />
                  <motion.div 
                    className="relative z-10 w-10 h-10 md:w-16 md:h-16 lg:w-20 lg:h-20 border-2 border-white rounded-full flex items-center justify-center transition-all duration-75 group-hover:bg-[var(--accent-red)] group-hover:border-[var(--accent-red)] group-hover:scale-125 bg-black/30"
                    data-testid={`button-play-${video.id}`}
                  >
                    <Play className="w-3 h-3 md:w-5 md:h-5 lg:w-6 lg:h-6 ml-0.5 text-white" />
                  </motion.div>
                </div>
                
                <div className="p-3 md:p-4 lg:p-6">
                  <span className="text-[8px] md:text-[10px] lg:text-xs text-[var(--accent-red)] uppercase tracking-[1px] font-semibold mb-1 md:mb-2 block">
                    {video.duration}
                  </span>
                  
                  <h3 className="text-xs md:text-sm lg:text-lg font-semibold lowercase tracking-tight mb-1 md:mb-2 text-[var(--text-dark)]">
                    {video.title}
                  </h3>
                  
                  <p className="text-[10px] md:text-xs lg:text-sm text-[var(--text-dark)]/60">
                    {video.company}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-8 md:mt-12 flex justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15, delay: 0 }}
            viewport={{ once: true }}
          >
            <a
              href="/case-studies"
              onClick={() => window.scrollTo(0, 0)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                width: "220px",
                height: "56px",
                borderRadius: "28px",
                border: "2px solid #ff3333",
                background: "rgba(255,255,255,0.85)",
                color: "#ff3333",
                fontSize: "16px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                textTransform: "lowercase",
                whiteSpace: "nowrap",
                textDecoration: "none",
                transition: "background 0.075s ease",
                boxShadow: "0 10px 30px rgba(255,51,51,0.15)",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,1)")}
              onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.85)")}
            >
              case studies
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
                <path d="M2 12L12 2M12 2H5M12 2V9" stroke="#ff3333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <div style={{ width: "220px" }}>
              <FlipButton
                onClick={() => {
                  const element = document.getElementById("contact");
                  if (element) {
                    const headerOffset = 100;
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                  }
                }}
                size="medium"
                fullWidth
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
