"use client";

import { motion } from "motion/react";
import { Plus, Minus } from "@phosphor-icons/react";
import { useState } from "react";

const faqs = [
  {
    question: "How quickly can I start?",
    answer:
      "Instantly after signup. You'll receive an email with instructions on how to access the indicator and schedule your first mentorship session.",
  },
  {
    question: "Which markets does it cover?",
    answer:
      "The Gold Power Indicator is versatile and works across Forex, Crypto, and Stocks. It's designed to identify high-probability setups in any liquid market.",
  },
  {
    question: "Is it beginner-friendly?",
    answer:
      "Absolutely. The mentorship program includes step-by-step guidance, and the indicator is designed to be intuitive, even if you're new to trading.",
  },
  {
    question: "Will I make profits every trade?",
    answer:
      "No system is perfect, and trading always involves risk. However, our tools and mentorship significantly improve your odds by focusing on high-probability setups and proper risk management.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 px-4 md:px-8 w-full max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium tracking-tighter text-white mb-6">
            Your Questions <br />
            <span className="text-gold">Answered.</span>
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-[40ch] mb-10">
            Everything you need to know about the Gold Power Indicator and our
            mentorship program.
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-surface border border-white/10 hover:border-gold/50 text-white rounded-full font-medium transition-colors"
          >
            Still Have Questions? Let's Chat
          </motion.button>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`border rounded-[2rem] overflow-hidden transition-colors duration-300 ${
                  isOpen
                    ? "bg-surface border-gold/30 shadow-[inset_0_1px_0_rgba(250,204,21,0.1)]"
                    : "bg-transparent border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-8 text-left focus:outline-none"
                >
                  <span className="text-xl font-display font-medium text-white pr-8">
                    {faq.question}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${isOpen ? "bg-gold text-background" : "bg-white/5 text-zinc-400"}`}
                  >
                    {isOpen ? <Minus weight="bold" /> : <Plus weight="bold" />}
                  </div>
                </button>

                <motion.div
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="p-8 pt-0 text-zinc-400 leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
