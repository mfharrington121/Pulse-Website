import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, ArrowLeft, Users, Target, Award, Lightbulb, Camera, MapPin } from "lucide-react";
import { Link } from "wouter";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import headshotImg from "@assets/headshot_1754170408547.png";
import videoProductionImg from "@assets/media_1754170549516.png";
import barrettLogo from "@assets/barrett_medical_logo_1754171444254.jpg";
import hopforceLogo from "@assets/hopforce_logo_1754171404394.jpg";
import homeOutsideLogo from "@assets/HOlogo_1754171623338.png";
// Using headshot as placeholder for OSCI Labs logo
// import osciLogo from "@assets/headshot_1754170408547.png";

const achievements = [
  { value: "21x", label: "LinkedIn Growth", description: "Barrett Medical audience boost" },
  { value: "100k+", label: "Video Views", description: "Barrett testimonial reach" },
  { value: "3-5x", label: "ROI Delivered", description: "Average client return on investment" },
  { value: "7", label: "Engineering Clients", description: "Active client portfolio" },
  { value: "100+", label: "New Sales", description: "From $20B+ enterprises" },
  { value: "60x", label: "Speed Increase", description: "Manufacturing quote cycle" }
];

const values = [
  {
    icon: Target,
    title: "Engineering Excellence",
    description: "We understand the technical depth and precision that engineering requires, bringing that same rigor to our marketing."
  },
  {
    icon: Users,
    title: "B2B Focus",
    description: "Specialized in business-to-business engineering companies, we know how to reach decision-makers and technical audiences."
  },
  {
    icon: Award,
    title: "Proven Results",
    description: "Our track record speaks for itself - 250% LinkedIn growth, 3-5x ROI, and satisfied engineering clients."
  },
  {
    icon: Lightbulb,
    title: "Innovation Mindset",
    description: "We combine engineering thinking with creative marketing to produce content that's both technically accurate and engaging."
  }
];

const experience = [
  {
    company: "Hayden Consulting Group",
    role: "Incoming Associate Consultant",
    period: "Starting August 2025",
    achievements: [
      "Will specialize in Market Access and Commercialization",
      "Working with world's largest pharmaceutical companies",
      "80-person Biopharma consulting firm"
    ]
  },
  {
    company: "Pulse Marketing",
    role: "Founder",
    period: "September 2024 - Present",
    achievements: [
      "Lead team of 3 to produce content for 7 engineering firm clients",
      "Scaled to 7 engineering clients in 3 months through targeted outreach",
      "Barrett: Created first testimonial receiving 100k+ views",
      "Home Outside: GTM plan for 500k app download target"
    ]
  },
  {
    company: "Barrett Technology, LLC",
    role: "Biomedical Engineering Intern & Marketing Consultant",
    period: "May 2023 - August 2024",
    achievements: [
      "Reduced manufacturing quote cycle time from 30min to 30s with AI Python UI",
      "Drove 100+ new sales from $20B+ enterprises via online store",
      "Boosted LinkedIn audience 21x supporting >50% YoY revenue growth",
      "Created first ROI calculation for Burt flagship robot"
    ]
  },
  {
    company: "Engineers Without Borders",
    role: "Managing Director",
    period: "January 2022 - December 2024",
    achievements: [
      "Revitalized club from 6 to 100+ members (now top 3 largest at Tufts)",
      "Secured $100k endowment after presenting to Board of Advisors",
      "Designed $40k water distribution network in Malawi (1,500 students)",
      "50% higher member retention, 20% reduction in leadership churn"
    ]
  }
];

export default function About() {
  const valuesRef = useRef(null);
  const experienceRef = useRef(null);
  const achievementsRef = useRef(null);
  
  const isValuesInView = useInView(valuesRef, { once: true, amount: 0.2 });
  const isExperienceInView = useInView(experienceRef, { once: true, amount: 0.2 });
  const isAchievementsInView = useInView(achievementsRef, { once: true, amount: 0.2 });

  return (
    <div className="min-h-screen bg-dark-primary text-white overflow-x-hidden">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-dark-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link href="/">
              <motion.button
                className="inline-flex items-center text-pulse-pink hover:text-pulse-pink-light mb-6 transition-colors duration-300"
                whileHover={{ x: -5 }}
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Home
              </motion.button>
            </Link>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
              About Pulse
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Driven by engineering excellence and marketing innovation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.img
                src={headshotImg}
                alt="Maxwell Harrington - Founder of Pulse Marketing"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.15 }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h2
                className="text-4xl md:text-5xl font-bold mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Meet the Founder
              </motion.h2>
              <motion.h3
                className="text-3xl font-bold mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Maxwell Harrington
              </motion.h3>
              <motion.p
                className="text-xl text-pulse-pink mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Incoming AC @Hayden | MIT Sloan Admit | Tufts BME | Founder
              </motion.p>

              <div className="space-y-4 text-gray-300 mb-8">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  Hi there, I'm Max! I'm a recent Tufts grad in Biomedical Engineering / Entrepreneurship, and future Sloan MBA. I'm starting at Hayden Biopharma Consulting this fall.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  At Tufts, I built and managed our 100-person team in Engineers Without Borders. I'm currently building Pulse, my marketing agency for engineering firms, before heading to Sloan via Deferred MBA Admission in 4-5 years.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  Long-term, I want to build a Medtech firm that supports Sub-Saharan communities.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="text-pulse-pink-light font-medium"
                >
                  Shoot me a DM or connect if more interested in anything above!
                </motion.p>
              </div>

              <motion.a
                href="https://www.linkedin.com/in/mharrington21/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-pulse-pink hover:bg-pulse-pink-light px-6 py-3 rounded-lg hover-fast gap-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ExternalLink className="w-5 h-5" />
                Connect on LinkedIn
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Work Gallery Section */}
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
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-dark-primary" ref={valuesRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isValuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Values</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              What sets us apart in the marketing world
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="bg-dark-secondary rounded-2xl p-8 hover:bg-dark-tertiary transition-all duration-300 group cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                animate={isValuesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.02, 
                  y: -5,
                  boxShadow: "0 20px 40px rgba(255, 77, 109, 0.1)" 
                }}
              >
                <motion.div
                  className="w-12 h-12 bg-pulse-pink rounded-xl flex items-center justify-center mb-4"
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 360,
                    boxShadow: "0 0 20px rgba(255, 77, 109, 0.5)"
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <value.icon className="text-white w-6 h-6" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4 text-pulse-pink group-hover:text-pulse-pink-light transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-dark-secondary" ref={experienceRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isExperienceInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Experience</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A track record of engineering excellence and marketing success
            </p>
          </motion.div>

          <div className="space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                className="bg-dark-tertiary rounded-2xl p-8 hover:bg-dark-card transition-all duration-300"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isExperienceInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-pulse-pink mb-2">{exp.company}</h3>
                    <p className="text-xl text-gray-300">{exp.role}</p>
                  </div>
                  <div className="text-gray-400 md:text-right mt-2 md:mt-0">
                    {exp.period}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {exp.achievements.map((achievement, achIndex) => (
                    <motion.div
                      key={achIndex}
                      className="flex items-center text-gray-300"
                      initial={{ opacity: 0, x: -20 }}
                      animate={isExperienceInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.5, delay: index * 0.2 + achIndex * 0.1 }}
                    >
                      <div className="w-2 h-2 bg-pulse-pink rounded-full mr-3" />
                      {achievement}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Grid */}
      <section className="py-20 bg-dark-primary" ref={achievementsRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isAchievementsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Key Achievements</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Numbers that demonstrate our impact
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="bg-dark-secondary p-6 rounded-xl hover:bg-dark-tertiary transition-all duration-300 cursor-pointer text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isAchievementsInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 10px 20px rgba(255, 77, 109, 0.1)" 
                }}
              >
                <div className="text-3xl font-bold text-pulse-pink mb-2">{achievement.value}</div>
                <div className="text-lg font-semibold text-gray-300 mb-1">{achievement.label}</div>
                <div className="text-sm text-gray-500">{achievement.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-dark-tertiary rounded-3xl p-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Work Together?</h2>
            <p className="text-xl text-gray-400 mb-8">
              Let's bring your engineering expertise to life through compelling marketing content.
            </p>
            <Link href="/#contact">
              <motion.button
                className="bg-pulse-pink hover:bg-pulse-pink-light px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get in Touch
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}