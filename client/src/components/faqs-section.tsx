import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    id: "what-you-do",
    question: "what exactly do you do?",
    answer: "we film video and write content for medtech companies. we help commercialize their products by managing social pages (linkedin, instagram, wefunder, youtube)."
  },
  {
    id: "who-work-with",
    question: "who do you work with?",
    answer: "5-25 person engineering teams looking to commercialize, raise capital, and grow revenue."
  },
  {
    id: "how-long",
    question: "how long does a project take?",
    answer: "we prefer to work with clients for multiple months at a time to hone your communication style. from first contact to distribution we turnaround in 3 weeks."
  },
  {
    id: "ai-content",
    question: "what do you know about ai? will it write our content?",
    answer: "all content is written by hand. other than that, we're immersed in the newest ai tools like n8n, claude artifacts, prompting techniques, and the many other ways ai can make you and your business more efficient."
  },
  {
    id: "what-different",
    question: "what makes you different?",
    answer: "we're engineers turned marketeers. we've worked with 7 clients across the space, and have patterns to understand your business in just 3 weeks time."
  }
];

export default function FAQsSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section id="faqs" className="py-12 md:py-16 px-4 md:px-16 bg-gray-100/70">
      <div className="flex">
        <motion.div
          className="hidden md:flex flex-col items-center mr-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-[2px] text-[var(--accent-red)] font-semibold writing-vertical rotate-180">
            frequently asked
          </span>
          <motion.div 
            className="w-[2px] bg-[var(--accent-red)] mt-4 flex-1"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            style={{ transformOrigin: "top" }}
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
              frequently <span className="text-[var(--accent-red)] font-semibold">asked.</span>
            </h2>
          </motion.div>

          <div className="w-full">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.id}
                className="glass-card p-6 md:p-8 mb-3 rounded-xl cursor-pointer transition-all duration-75 hover:shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
                onClick={() => toggleFaq(faq.id)}
                data-testid={`faq-${faq.id}`}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-base md:text-lg lg:text-xl xl:text-2xl 2xl:text-3xl font-semibold lowercase tracking-tight text-[var(--text-dark)]">
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{ rotate: activeId === faq.id ? 45 : 0 }}
                    transition={{ duration: 0.15 }}
                    className="text-[var(--accent-red)]"
                    data-testid={`button-toggle-${faq.id}`}
                  >
                    <Plus className="w-5 h-5 md:w-6 md:h-6" />
                  </motion.div>
                </div>
                
                <AnimatePresence>
                  {activeId === faq.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.15 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm md:text-base lg:text-lg xl:text-xl 2xl:text-2xl text-[var(--text-dark)]/70 leading-relaxed mt-4 md:mt-6">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
