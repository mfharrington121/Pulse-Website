import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Video, PenTool, Film, FileText, Mail } from "lucide-react";
import contentWritingImage from "@assets/maxInOffice_1754175098255.webp";
import videoProductionImage from "@assets/media_1754257356405.webp";

const services = [
  {
    icon: Video,
    title: "Video Production",
    description: "From product demos to customer testimonials, we create compelling video content that showcases your engineering solutions.",
    image: videoProductionImage,
    offerings: [
      {
        icon: Film,
        title: "Engineering Demo Videos",
        description: "Transform complex technical processes into clear, engaging visual stories that prospects actually watch"
      },
      {
        icon: Video,
        title: "Customer Success Stories",
        description: "Capture authentic testimonials that showcase real ROI and build trust with decision-makers"
      },
      {
        icon: FileText,
        title: "LinkedIn Video Content",
        description: "Short-form videos optimized for B2B engagement that position you as an industry thought leader"
      }
    ]
  },
  {
    icon: PenTool,
    title: "Content Writing",
    description: "Our ghostwriting services help you communicate complex engineering concepts in accessible, engaging language.",
    image: contentWritingImage,
    offerings: [
      {
        icon: FileText,
        title: "Technical LinkedIn Articles",
        description: "Engineering insights translated into compelling narratives that generate qualified leads"
      },
      {
        icon: Mail,
        title: "Email Nurture Campaigns",
        description: "Automated sequences that educate prospects and accelerate your sales cycle"
      },
      {
        icon: PenTool,
        title: "Case Studies & White Papers",
        description: "In-depth content that demonstrates your expertise and converts readers into customers"
      }
    ]
  }
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="services" className="py-20 bg-dark-primary" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl xl:text-6xl 2xl:text-7xl font-bold mb-6">Our Services</h2>
          <p className="text-xl xl:text-2xl 2xl:text-3xl text-gray-400 max-w-4xl mx-auto">
            We transform your engineering expertise into compelling content that drives growth and builds trust with your audience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group bg-dark-secondary rounded-3xl p-8 hover:bg-dark-tertiary hover-fast cursor-pointer"
              initial={{ opacity: 0, x: index === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index === 0 ? -50 : 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.02, 
                y: -10,
                boxShadow: "0 25px 50px rgba(255, 77, 109, 0.1)" 
              }}
            >
              <motion.div
                className="w-full h-64 bg-cover bg-center rounded-2xl mb-6"
                style={{ backgroundImage: `url(${service.image})` }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />

              <div className="flex items-center mb-4">
                <motion.div
                  className="w-12 h-12 bg-pulse-pink rounded-xl flex items-center justify-center mr-4"
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 360,
                    boxShadow: "0 0 20px rgba(255, 77, 109, 0.5)"
                  }}
                  transition={{ duration: 0.15 }}
                >
                  <service.icon className="text-white w-6 h-6" />
                </motion.div>
                <h3 className="text-2xl font-bold">{service.title}</h3>
              </div>

              <p className="text-gray-400 mb-8">{service.description}</p>

              <div className="space-y-4 mb-8">
                {service.offerings.map((offering, offeringIndex) => (
                  <motion.div
                    key={offeringIndex}
                    className="flex items-start bg-dark-tertiary rounded-xl p-4 hover:bg-dark-primary transition-colors duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.5, delay: index * 0.2 + offeringIndex * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-pulse-pink/20 rounded-lg flex items-center justify-center mr-4">
                      <offering.icon className="text-pulse-pink w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold mb-1">{offering.title}</h4>
                      <p className="text-gray-400 text-sm">{offering.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                className="w-full bg-pulse-pink hover:bg-pulse-pink-light py-3 rounded-lg font-semibold transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const element = document.getElementById("contact");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Learn More
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
