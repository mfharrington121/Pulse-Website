import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Link } from "wouter";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import headshotImg from "@assets/headshot_1754170408547.webp";

// Malawi photos
import tlMalawi1 from "@assets/tl_malawi_team.webp";
import tlMalawi2 from "@assets/tl_malawi_kids.webp";
import tlMalawi3 from "@assets/tl_malawi_science.webp";
import tlMalawi4 from "@assets/tl_malawi_tankpush.webp";
import tlMalawi5 from "@assets/tl_malawi_tower.webp";
import tlMalawi6 from "@assets/tl_malawi_periodictable.webp";

// Greenhouse photos
import tlGh1 from "@assets/tl_greenhouse_team.webp";
import tlGh2 from "@assets/tl_greenhouse_working.webp";
import tlGh3 from "@assets/tl_greenhouseinside.webp";
import tlGh4 from "@assets/tl_greenhouseoutside.webp";
import tlGh5 from "@assets/tl_greenhouse_pl.webp";
import tlGh6 from "@assets/tl_greenhouse_sketch.webp";

// E-Week photos
import tlEw1 from "@assets/tl_eweek.webp";
import tlEw2 from "@assets/tl_eweek_schedule.webp";
import tlEw3 from "@assets/tl_eweek2.webp";
import tlEw4 from "@assets/tl_eweek3.webp";
import tlEw5 from "@assets/tl_eweek4.webp";

// Technical Engineering — Guitar Hero
import teGuitar1 from "@assets/te_guitarteam.webp";
import teGuitarV1 from "@assets/te_guitar_prototype.mp4";
import teGuitarV2 from "@assets/te_guitar_prototype2.mp4";
import teGuitarV3 from "@assets/te_guitar_runthrough.mp4";
import teGuitarV4 from "@assets/te_guitar_firealarm.mp4";
import teGuitarV5 from "@assets/te_guitar_test.mp4";

// Technical Engineering — Gnome
import teGnome1 from "@assets/te_gnome_nolop.webp";
import teGnome2 from "@assets/te_gnome_ground.webp";
import teGnome3 from "@assets/te_gnome_inside.webp";
import teGnome4 from "@assets/te_sensing.webp";
import teGnome5 from "@assets/te_sensing2.webp";
import teGnomeV1 from "@assets/te_gnome_test.mp4";

// Technical Engineering — Personal Projects
import tePx1 from "@assets/te_pxart_1.webp";
import tePx2 from "@assets/te_3dprint.webp";
import tePx3 from "@assets/te_3dprint_progress.webp";

// Technical Engineering — Barrett / Nano Lab
import teBt1 from "@assets/te_capture_d_e_cran_2024_02_13_a_2_44_02_pm_copy.webp";
import teBt2 from "@assets/te_capture_d_e_cran_2024_02_13_a_2_44_41_pm_copy.webp";
import teBt3 from "@assets/te_capture_d_e_cran_2024_02_13_a_2_48_40_pm_copy.webp";
import teBt4 from "@assets/te_capture_d_e_cran_2023_04_20_a_7_12_16_pm.webp";
import teBt5 from "@assets/te_capture_d_e_cran_2024_02_27_a_12_19_51_am_copy.webp";
import teSensing1 from "@assets/te_sensinggraph.webp";
import teSensing2 from "@assets/te_sensingsetup.webp";
import teImplantPdf from "@assets/te_implant_presentation.pdf";
import teImplantPreview from "@assets/te_implant_preview.webp";
import teLoadBearing1 from "@assets/te_loadbearing1.webp";
import teLoadBearing2 from "@assets/te_loadbearing2.webp";
import teLoadBearing3 from "@assets/te_loadbearing3.webp";
import teJumpscare from "@assets/te_jumpscare.webp";
import tePemi1 from "@assets/te_pemi1.webp";
import tePemi2 from "@assets/te_pemi2.webp";
import tePemi3 from "@assets/te_pemi3.webp";
import teSensingPdf from "@assets/te_sensing_presentation.pdf";
import tlOrgChart from "@assets/tl_orgchart_filled.webp";

// photo order: greenhouse — swap bottom-middle to top-middle, replace 3rd with orgchart
// original order: tlGh1(team), tlGh2(working), tlGh3(inside), tlGh4(outside), tlGh5(pl), tlGh6(sketch)
// "replace third with ewb org chart, move bottom middle (tlGh5) to top middle, swap"
// top row: tlGh1, tlGh5, tlOrgChart  |  bottom row: tlGh4, tlGh2, tlGh6
const malawiPhotos = [tlMalawi1, tlMalawi2, tlMalawi3, tlMalawi4, tlMalawi5, tlMalawi6];
const greenhousePhotos = [tlGh1, tlGh5, tlOrgChart, tlGh4, tlGh2, tlGh6];
const eweekPhotos = [tlEw1, tlEw2, tlEw3, tlEw4, tlEw5];


function Lightbox({ photos, startIndex, onClose }: { photos: string[]; startIndex: number; onClose: () => void }) {
  const [idx, setIdx] = useState(startIndex);
  const prev = useCallback(() => setIdx(i => (i - 1 + photos.length) % photos.length), [photos.length]);
  const next = useCallback(() => setIdx(i => (i + 1) % photos.length), [photos.length]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, prev, next]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      onClick={onClose}
    >
      <button
        className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors duration-75"
        onClick={onClose}
      >
        <X className="w-5 h-5" />
      </button>
      <button
        className="absolute left-4 md:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors duration-75"
        onClick={e => { e.stopPropagation(); prev(); }}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <motion.img
        key={idx}
        src={photos[idx]}
        alt=""
        className="max-h-[85vh] max-w-[85vw] rounded-2xl object-contain shadow-2xl"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.15 }}
        onClick={e => e.stopPropagation()}
      />
      <button
        className="absolute right-4 md:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors duration-75"
        onClick={e => { e.stopPropagation(); next(); }}
      >
        <ChevronRight className="w-6 h-6" />
      </button>
      <div className="absolute bottom-5 flex gap-1.5">
        {photos.map((_, i) => (
          <button
            key={i}
            onClick={e => { e.stopPropagation(); setIdx(i); }}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-75 ${i === idx ? "bg-white w-4" : "bg-white/40"}`}
          />
        ))}
      </div>
    </motion.div>
  );
}

function PhotoGrid({ photos, mutedSrcs = [] }: { photos: string[]; mutedSrcs?: string[] }) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const isVideo = (src: string) => src.endsWith(".mp4");
  const imgPhotos = photos.filter(s => !isVideo(s));
  return (
    <>
      <div className="grid grid-cols-3 gap-3">
        {photos.map((src, i) => (
          <div
            key={i}
            className={`aspect-[4/3] rounded-xl overflow-hidden group ${isVideo(src) ? "" : "cursor-zoom-in"}`}
            onClick={() => !isVideo(src) && setLightbox(imgPhotos.indexOf(src))}
          >
            {isVideo(src) ? (
              <video src={src} className="w-full h-full object-cover" controls playsInline muted={mutedSrcs.includes(src)} />
            ) : (
              <img src={src} alt="" className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105" />
            )}
          </div>
        ))}
      </div>
      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox photos={imgPhotos} startIndex={lightbox} onClose={() => setLightbox(null)} />
        )}
      </AnimatePresence>
    </>
  );
}


const Section = React.forwardRef<HTMLElement, { children: React.ReactNode; className?: string }>(
  ({ children, className = "" }, ref) => (
    <section ref={ref} className={`px-4 md:px-16 ${className}`}>
      <div className="max-w-[1100px] mx-auto">{children}</div>
    </section>
  )
);

export default function About() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navigation />

      {/* Hero */}
      <Section className="pt-32 pb-0">
        <Link href="/">
          <span className="text-xs uppercase tracking-[2px] text-[var(--accent-red)] font-semibold cursor-pointer hover:underline">
            ← back to home
          </span>
        </Link>
        <div className="flex flex-col lg:flex-row gap-12 items-start mt-6">
          <motion.img
            src={headshotImg}
            alt="Maxwell Harrington"
            className="w-48 h-48 lg:w-60 lg:h-60 rounded-3xl object-cover object-top flex-shrink-0 shadow-lg"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h1 className="text-5xl md:text-6xl font-light tracking-tight text-[var(--text-dark)] lowercase mb-2">
              maxwell <span className="text-[var(--accent-red)] font-semibold">harrington.</span>
            </h1>
            <p className="text-base text-[var(--text-dark)]/60 lowercase tracking-widest mb-6">
              tufts bme · mit sloan admit · founder of pulse
            </p>
            <div className="flex flex-col gap-4 text-[var(--text-dark)]/80 text-base leading-relaxed max-w-2xl">
              <p>
                Hi there, I'm Max. I'm a recent Tufts grad in Biomedical Engineering and Entrepreneurship, and a future Sloan MBA. I'm starting at Hayden Biopharma Consulting this fall.
              </p>
              <p>
                At Tufts, I built and led our 100-person Engineers Without Borders chapter, growing it from 6 members to one of the top 3 largest clubs on campus, securing a $100k endowment, and designing a $40k water distribution network serving 1,500 students in Malawi.
              </p>
              <p>
                I founded Pulse to bring engineering marketing expertise to medtech firms. Long-term, I want to build a medtech company that supports Sub-Saharan communities.
              </p>
            </div>
            <a
              href="https://www.linkedin.com/in/mharrington21/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 bg-[var(--accent-red)] hover:bg-[var(--accent-red)]/90 text-white px-5 py-2.5 rounded-full text-sm font-semibold lowercase tracking-wide transition-all duration-75"
            >
              <ExternalLink className="w-4 h-4" />
              connect on linkedin
            </a>
          </motion.div>
        </div>
      </Section>

      {/* EWB Spotlight */}
      {/* Team Leadership */}
      <Section className="py-16">
        <h2 className="text-3xl md:text-4xl font-light text-[var(--text-dark)] lowercase mb-8">team <span className="text-[var(--accent-red)] font-semibold">leadership.</span></h2>
        {[
          {
            title: "Tufts Engineers Without Borders — Malawi",
            link: "https://engineering.tufts.edu/news-events/news/tufts-engineers-improve-water-access-malawi",
            bullets: ["As Project Lead, I inherited a project that had been stagnant for four years and finished it in 13 months, traveling to Malawi to build a water system that is still running today."],
            stats: [
              { value: "6→100+", label: "members grown" },
              { value: "$100k", label: "endowment secured" },
              { value: "$40k", label: "water network in malawi" },
              { value: "1,500", label: "students served" }
            ],
            photos: malawiPhotos
          },
          {
            title: "Tufts Engineers Without Borders — Greenhouse",
            link: "https://www.tuftsdaily.com/article/2024/10/tufts-ewb-discusses-goals-upcoming-plans-for-recently-opened-greenhouse-near-student-garden",
            bullets: ["My fellow Project Lead and I managed eight technical groups, each building their own piece of the greenhouse. We finished in six months and it remains on the Tufts campus today."],
            stats: [
              { value: "80", label: "students managed" },
              { value: "8", label: "internal design projects" },
              { value: "$15k", label: "raised" },
              { value: "1", label: "monthly kale donation" }
            ],
            photos: greenhousePhotos
          },
          {
            title: "Tufts Engineering Discovery Week",
            link: null,
            bullets: ["I ran Engineering Discovery Week at Tufts in Fall 2024, putting together hands-on events and speakers for hundreds of students during their first week of classes, scheduled so nothing overlapped with a single first-year course."],
            stats: [
              { value: "13", label: "events run" },
              { value: "250+", label: "students reached" },
              { value: "8", label: "person steering committee" },
              { value: "$2k", label: "raised in funding" }
            ],
            photos: eweekPhotos
          }
        ].map((sub, si) => (
          <div key={sub.title}>
            {si > 0 && <hr className="border-0 border-t border-[var(--text-dark)]/10 my-8" />}
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              <div className="lg:w-[40%] flex-shrink-0 flex flex-col gap-3">
                {sub.link ? (
                  <a href={sub.link} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 w-fit">
                    <h3 className="text-lg font-semibold text-[var(--text-dark)] group-hover:text-[var(--accent-red)] transition-colors duration-75">{sub.title}</h3>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--text-dark)]/30 group-hover:text-[var(--accent-red)] transition-colors duration-75" />
                  </a>
                ) : (
                  <h3 className="text-lg font-semibold text-[var(--text-dark)]">{sub.title}</h3>
                )}
                {sub.bullets.length > 0 && (
                  <p className="text-sm text-[var(--text-dark)]/70 leading-relaxed">{sub.bullets.join(" ")}</p>
                )}
                {(sub as any).stats && (
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    {(sub as any).stats.map((stat: { value: string; label: string }) => (
                      <div key={stat.label}>
                        <div className="text-2xl font-semibold text-[var(--accent-red)]">{stat.value}</div>
                        <div className="text-xs text-[var(--text-dark)]/60 lowercase tracking-wide">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <PhotoGrid photos={sub.photos} />
              </div>
            </div>
          </div>
        ))}
      </Section>

      {/* Technical Engineering */}
      <Section className="py-16">
        <hr className="border-0 border-t border-[var(--text-dark)]/10 mb-8" />
        <h2 className="text-3xl md:text-4xl font-light text-[var(--text-dark)] lowercase mb-8">technical <span className="text-[var(--accent-red)] font-semibold">engineering.</span></h2>
        {[
          {
            title: "ES4: Guitar Hero FPGA",
            link: "https://www.ece.tufts.edu/es/4/",
            bullets: ["The ES4 final project was a Guitar Hero game built entirely on an FPGA using logic gates (AND, NOR, XOR) and an actual guitar controller that only scored you if you played Nirvana's Smells Like Teen Spirit at exactly the right time."],
            photos: [teGuitar1, teGuitarV3, teGuitarV4],
            mutedSrcs: []
          },
          {
            title: "ENT161: Water-Sensing Garden Gnome",
            link: "https://derbyecenter.tufts.edu/courses/ent161-consumer/",
            bullets: ["For ENT161 I prototyped a garden gnome with embedded soil moisture sensors, a built-in battery, and an ESP8266 that sent readings over Bluetooth to a website I designed, all packaged as a consumer product."],
            photos: [teGnome2, teGnome3, teGnomeV1]
          },
          {
            title: "BME6: 3D Printed Femur Implant",
            link: "https://engineering.tufts.edu/bme/",
            bullets: ["For BME6 I researched a topic in biomedical engineering, wrote a paper on it, and 3D printed a femur implant model to visualize the concept for the final presentation."],
            photos: [tePx2, tePx3, teImplantPreview],
            pdf: { url: teImplantPdf, label: "View Implant Presentation" }
          },
          {
            title: "BME9: CT Supine Load-Bearing Mount",
            link: "https://faril.mgh.harvard.edu/",
            bullets: ["For our BME Capstone (BME9), our team designed and built a load-bearing mount for supine CT scans, working with the FARIL Lab at Harvard MGH from prototype to final presentation the day before graduation."],
            photos: [teLoadBearing1, teLoadBearing2, teLoadBearing3],
            pdf: { url: teJumpscare, label: "View Presentation" }
          },
          {
            title: "Nano Lab: pH Sensing Electrodes",
            link: "https://www.nanolab.info/",
            bullets: ["Fabricated electrodes at the Tufts Nano Lab to measure pH drift over time in allograft rejection experiments, taking the work from bench fabrication through data collection."],
            photos: [teBt1, teBt2, teBt3],
            pdf: { url: teSensingPdf, label: "View Electrodes Presentation" }
          },
          {
            title: "Pemi Loop: Laser Cut Topo Map",
            link: null,
            bullets: ["I built a laser cut topographic map of the Pemigewasset Wilderness with the highest peaks marked with flags, as a gift for my brother after we ran the 30-mile Pemi Loop with our dad the summer before."],
            photos: [tePemi1, tePemi2, tePemi3]
          }
        ].map((sub, si) => (
          <div key={sub.title}>
            {si > 0 && <hr className="border-0 border-t border-[var(--text-dark)]/10 my-8" />}
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              <div className="lg:w-[40%] flex-shrink-0 flex flex-col gap-3">
                {sub.link ? (
                  <a href={sub.link} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 w-fit">
                    <h3 className="text-lg font-semibold text-[var(--text-dark)] group-hover:text-[var(--accent-red)] transition-colors duration-75">{sub.title}</h3>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--text-dark)]/30 group-hover:text-[var(--accent-red)] transition-colors duration-75" />
                  </a>
                ) : (
                  <h3 className="text-lg font-semibold text-[var(--text-dark)]">{sub.title}</h3>
                )}
                {sub.bullets.length > 0 && (
                  <p className="text-sm text-[var(--text-dark)]/70 leading-relaxed">{sub.bullets.join(" ")}</p>
                )}
                {(sub as any).pdf && (
                  <a
                    href={(sub as any).pdf.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-red)] hover:underline mt-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {(sub as any).pdf.label}
                  </a>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <PhotoGrid photos={sub.photos} mutedSrcs={(sub as any).mutedSrcs} />
              </div>
            </div>
          </div>
        ))}
      </Section>

      {/* CTA */}
      <Section className="pb-24">
        <motion.div
          className="glass-card rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
        >
          <div>
            <h2 className="text-3xl font-light text-[var(--text-dark)] lowercase mb-2">
              what's next? <span className="text-[var(--accent-red)] font-semibold">that's up to you.</span>
            </h2>
            <p className="text-[var(--text-dark)]/60 text-sm lowercase tracking-wide">see our case studies</p>
          </div>
          <div className="flex gap-4 flex-shrink-0 flex-wrap">
            <Link href="/case-studies" onClick={() => window.scrollTo(0, 0)}>
              <span className="bg-[var(--accent-red)] hover:bg-[var(--accent-red)]/90 text-white px-6 py-3 rounded-full text-sm font-semibold lowercase tracking-wide transition-all duration-75 cursor-pointer inline-block">
                view case studies →
              </span>
            </Link>
            <a
              href="https://www.linkedin.com/in/mharrington21"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[var(--accent-red)] text-[var(--accent-red)] hover:bg-[var(--accent-red)]/5 px-6 py-3 rounded-full text-sm font-semibold lowercase tracking-wide transition-all duration-75 inline-flex items-center gap-2"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              visit my linkedin
            </a>
          </div>
        </motion.div>
      </Section>

      <Footer />
    </div>
  );
}
