import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Link } from "wouter";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import barrettLogo from "@assets/barrett_medical_logo_new.webp";
import barrettTechLogo from "@assets/barrett_advanced_robotics_logo.webp";
import eisanaLogo from "@assets/eisana_health_logo.webp";
import hopforceLogo from "@assets/hopforce_logo_1765079627533.webp";
import homeoutsideLogo from "@assets/Homeoutsidelogo_1765079927060.webp";
import hopforceThumbnail from "@assets/Screenshot_2025-12-06_at_10.34.10_PM_1765078525238.webp";
import homeoutsideThumbnail from "@assets/Screenshot_2025-12-06_at_10.34.48_PM_1765078525237.webp";

const caseStudies = [
  {
    id: "barrett",
    logo: barrettLogo,
    client: "Barrett Medical",
    website: "https://medical.barrett.com/",
    accentColor: "#3b5998",
    problem: "Barrett's upper extremity rehab robot had features you simply had to see: haptic feedback, therapist-guided motion, and patients genuinely enjoying their recovery.",
    action: "We shot a customer testimonial that put the robot in action and let the experience speak for itself.",
    results: [
      "100k+ video views on the testimonial",
      "21x LinkedIn audience growth",
      ">50% year-over-year revenue growth",
      "100+ new sales from enterprise accounts"
    ],
    youtubeId: "ITsnt6CJbho",
    linkedinUrl: null
  },
  {
    id: "hopforce",
    logo: hopforceLogo,
    client: "Hopforce",
    website: "https://www.linkedin.com/company/hopforce/",
    accentColor: "#f5a623",
    problem: "HIPPS coding is critical for nursing facilities but notoriously hard to explain in under a minute.",
    action: "We made a 60-second explainer that broke it down clearly enough to anchor a newsletter sent to 50,000 readers.",
    results: [
      "Newsletter distributed to 50,000+ readers",
      "High engagement from nursing facility operators",
      "Complex workflow communicated in under 60 seconds"
    ],
    youtubeId: null,
    thumbnail: hopforceThumbnail,
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7328124263503179777"
  },
  {
    id: "homeoutside",
    logo: homeoutsideLogo,
    client: "Home Outside",
    website: "https://homeoutside.com/",
    accentColor: "#7cb342",
    problem: "Home Outside is a 3D landscape design app whose value only clicks when you see plants pop into place in your own backyard.",
    action: "We produced video showing the app in action and built a GTM plan around it.",
    results: [
      "Complete GTM plan delivered",
      "500k app download target scoped and sequenced",
      "Video content resonated with core audience segment"
    ],
    youtubeId: null,
    thumbnail: homeoutsideThumbnail,
    linkedinUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7329174830866432001"
  },
  {
    id: "barrett-tech",
    logo: barrettTechLogo,
    client: "Barrett Technology",
    website: "https://barrett.com/",
    accentColor: "#e63946",
    problem: "Engineers evaluating motor controllers rarely stop to consider the true cost of building one from scratch.",
    action: "We shot a fast-paced video that accelerates in intensity to mirror the mounting complexity, showing just how much work goes into what Barrett has already solved.",
    results: [
      "Reframes the buy-vs-build conversation instantly",
      "Drives engineers toward Barrett as the obvious choice",
      "High retention through escalating visual pace"
    ],
    youtubeId: "c1WWJ8OOHs8",
    vertical: true,
    linkedinUrl: null
  },
  {
    id: "eisana-health",
    logo: eisanaLogo,
    client: "Eisana Health",
    website: "https://eisanahealth.com/",
    accentColor: "#1a8a99",
    problem: "Eisana Health is raising $1,000,000 for a breast cancer product. Investors needed to see the problem, the product, and the founder, Carole, a breast cancer survivor, all at once.",
    action: "We filmed and delivered a founder story video in four days, putting Carole on camera to vocalize the problem and make the investment case personal.",
    results: [
      "Delivered filming to final cut in 4 days",
      "Founder story told directly to investors on camera",
      "Supports $1M raise for breast cancer product"
    ],
    youtubeId: "6k8R5UnfIzE",
    vertical: true,
    linkedinUrl: null
  }
];

function CaseStudyCard({ study, index }: { study: typeof caseStudies[0]; index: number }) {
  return (
    <motion.div
      className="glass-card rounded-3xl overflow-hidden"
      style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.07 }}
    >
      <div className="flex flex-col lg:flex-row">
        {/* Left — case study text */}
        <div className={`flex flex-col gap-5 p-8 lg:p-10 ${study.vertical ? "flex-1" : "lg:w-[45%] flex-shrink-0"}`}>
          <a href={study.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group w-fit">
            {study.logo && <img src={study.logo} alt={study.client} className="h-10 w-auto object-contain" />}
            <span className="text-base font-semibold text-[var(--text-dark)] group-hover:text-[var(--accent-red)] transition-colors duration-75 flex items-center gap-1">
              {study.client}
              <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-75" />
            </span>
          </a>
          <div>
            <span className="text-xs uppercase tracking-[2px] font-semibold mb-1 block" style={{ color: "var(--accent-red)" }}>problem</span>
            <p className="text-sm text-[var(--text-dark)]/70 leading-relaxed">{study.problem}</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-[2px] font-semibold mb-1 block" style={{ color: "var(--accent-red)" }}>action</span>
            <p className="text-sm text-[var(--text-dark)]/70 leading-relaxed">{study.action}</p>
          </div>
          <div>
            <span className="text-xs uppercase tracking-[2px] font-semibold mb-2 block" style={{ color: "var(--accent-red)" }}>results</span>
            <ul className="flex flex-col gap-1.5">
              {study.results.map((r) => (
                <li key={r} className="flex items-start gap-2 text-sm text-[var(--text-dark)]">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: study.accentColor }} />
                  <span className="font-medium">{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* Right — video */}
        <div className={`flex items-center justify-center ${study.vertical ? "flex-shrink-0 p-4 bg-black/5" : "lg:flex-1 bg-black/5 p-6 lg:p-8"}`}>
          {study.youtubeId ? (
            <div className={`rounded-2xl overflow-hidden shadow-lg ${study.vertical ? "aspect-[9/16] w-44 md:w-56" : "w-full aspect-video"}`}>
              <iframe
                src={`https://www.youtube.com/embed/${study.youtubeId}`}
                title={`${study.client} video`}
                className="w-full h-full"
                style={{ border: 0 }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <a
              href={study.linkedinUrl!}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full aspect-video rounded-2xl overflow-hidden shadow-lg relative group block"
            >
              <img
                src={(study as any).thumbnail}
                alt={study.client}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-200 flex items-center justify-center">
                <span className="flex items-center gap-2 bg-white/90 text-[var(--text-dark)] font-semibold text-sm px-5 py-2.5 rounded-full shadow lowercase tracking-wide">
                  <ExternalLink className="w-4 h-4" />
                  watch on linkedin
                </span>
              </div>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navigation />

      <section className="pt-32 pb-8 px-4 md:px-16">
        <div className="max-w-[1200px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/">
              <span className="text-xs uppercase tracking-[2px] text-[var(--accent-red)] font-semibold cursor-pointer hover:underline">
                ← back to home
              </span>
            </Link>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-[var(--text-dark)] lowercase mt-4 mb-3">
              our <span className="text-[var(--accent-red)] font-semibold">work.</span>
            </h1>
            <p className="text-lg text-[var(--text-dark)]/60 lowercase tracking-wide max-w-xl">
              case studies from engineering and medtech clients
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 px-4 md:px-16 pb-24">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-8">
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={study.id} study={study} index={index} />
          ))}
        </div>

        <motion.div
          className="max-w-[1200px] mx-auto mt-16 glass-card rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
        >
          <div>
            <h2 className="text-3xl font-light text-[var(--text-dark)] lowercase mb-2">
              want to know more? <span className="text-[var(--accent-red)] font-semibold">let's connect.</span>
            </h2>
            <p className="text-[var(--text-dark)]/60 text-sm lowercase tracking-wide">learn about max or head back home</p>
          </div>
          <div className="flex gap-4 flex-shrink-0 flex-wrap">
            <Link href="/portfolio" onClick={() => window.scrollTo(0, 0)}>
              <span className="bg-[var(--accent-red)] hover:bg-[var(--accent-red)]/90 text-white px-6 py-3 rounded-full text-sm font-semibold lowercase tracking-wide transition-all duration-75 cursor-pointer inline-flex items-center gap-2">
                about max →
              </span>
            </Link>
            <Link href="/" onClick={() => window.scrollTo(0, 0)}>
              <span className="border border-[var(--accent-red)] text-[var(--accent-red)] hover:bg-[var(--accent-red)]/5 px-6 py-3 rounded-full text-sm font-semibold lowercase tracking-wide transition-all duration-75 cursor-pointer inline-block">
                ← back to home
              </span>
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
