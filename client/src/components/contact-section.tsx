import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUp, Star } from "lucide-react";
import mattImg from "@assets/Matt+rigby_1774161475630.webp";
import julieImg from "@assets/Julie-Moir-Meservy_1774161475631.jpg";
import barrettLogo from "@assets/barrettlogo_1765079924667.png";
import homeoutsideLogo from "@assets/Homeoutsidelogo_1765079927060.png";

function FiveStars() {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-[var(--accent-red)] text-[var(--accent-red)]" />
      ))}
    </div>
  );
}

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <section id="contact" className="py-32 px-4 md:px-12 xl:px-20 glass-section" ref={ref}>
      <div className="max-w-[1400px] mx-auto">

        {/* Main 2-column grid: left = heading + calendar, right = 2 review cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">

          {/* ── LEFT COLUMN: heading + calendar ── */}
          <div className="flex flex-col gap-6">

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.15 }}
              className="glass-card rounded-3xl px-8 py-10 flex items-center"
              style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-light lowercase tracking-tight text-[var(--text-dark)] leading-tight">
                let's <span className="text-[var(--accent-red)] font-semibold">talk.</span>
              </h2>
            </motion.div>

            {/* Calendar iframe */}
            <motion.div
              className="glass-card rounded-3xl overflow-hidden flex-1"
              style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.08)", minHeight: 500 }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.15, delay: 0.05 }}
            >
              <iframe
                src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ0CCO1inQ6XkUET1L6uJQfPoEqViN3XECriIlydQtcEOdA7X4kDLVJZTn0DiOOmLysgv0_gkg7x?gv=true"
                style={{ border: 0 }}
                width="100%"
                height="100%"
                frameBorder={0}
                title="Book a meeting"
                className="min-h-[500px]"
              />
            </motion.div>
          </div>

          {/* ── RIGHT COLUMN: 2 review cards stacked ── */}
          <div className="flex flex-col gap-6">

            {/* Review card 1 — image LEFT, quote RIGHT */}
            <motion.div
              className="glass-card rounded-3xl overflow-hidden flex flex-1"
              style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.15, delay: 0.1 }}
            >
              {/* Matt photo */}
              <img
                src={mattImg}
                alt="Matt Rigby"
                className="w-48 xl:w-56 2xl:w-64 flex-shrink-0 object-cover object-center self-stretch"
                style={{ minHeight: 192 }}
              />

              {/* Quote */}
              <div className="flex flex-col justify-center gap-4 p-6 xl:p-8 flex-1">
                <FiveStars />
                <blockquote className="text-[var(--text-dark)]/80 text-base xl:text-lg leading-relaxed font-light italic">"What you do differently is you never run out of ideas. There isn't anything we would change — we get an incredible deal!"</blockquote>
                <p className="text-[var(--text-dark)] font-semibold text-sm lowercase tracking-wide">matt rigby — barrett medical</p>
                <img src={barrettLogo} alt="Barrett Medical" className="h-32 xl:h-40 w-auto object-contain object-left" />
              </div>
            </motion.div>

            {/* Review card 2 — quote LEFT, image RIGHT */}
            <motion.div
              className="glass-card rounded-3xl overflow-hidden flex flex-1"
              style={{ boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.15, delay: 0.15 }}
            >
              {/* Quote */}
              <div className="flex flex-col justify-start gap-4 p-6 xl:p-8 pt-10 xl:pt-12 flex-1">
                <FiveStars />
                <blockquote className="text-[var(--text-dark)]/80 text-base xl:text-lg leading-relaxed font-light italic">
                  "the video content pulse created for us was exactly what we needed. professional, clear, and our audience loved it."
                </blockquote>
                <p className="text-[var(--text-dark)] font-semibold text-sm lowercase tracking-wide">
                  julie moir meservy — home outside
                </p>
                <img src={homeoutsideLogo} alt="Home Outside" className="h-64 xl:h-80 w-auto object-contain object-left" />
              </div>

              {/* Julie photo */}
              <img
                src={julieImg}
                alt="Julie Moir Meservy"
                className="w-48 xl:w-56 2xl:w-64 flex-shrink-0 object-cover self-stretch"
                style={{ minHeight: 192, objectPosition: "75% center" }}
              />
            </motion.div>

          </div>
        </div>

        {/* Back to top */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="mt-12 mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-white/80 border border-white/60 shadow-lg hover:bg-[var(--accent-red)] hover:border-[var(--accent-red)] transition-all duration-75 group"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.1, transition: { duration: 0.075 } }}
          data-testid="button-back-to-top"
        >
          <ArrowUp className="w-5 h-5 text-[var(--text-dark)]/60 group-hover:text-white transition-colors duration-75" />
        </motion.button>
      </div>
    </section>
  );
}
