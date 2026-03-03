import { motion } from "motion/react";
import { UserPlus, Link, CurrencyDollar } from "@phosphor-icons/react";

const steps = [
  {
    title: "Sign Up Instantly",
    description: "Get access immediately after registration.",
    icon: UserPlus,
  },
  {
    title: "Connect Your Tools",
    description: "Integrate the Gold Power Indicator with TradingView.",
    icon: Link,
  },
  {
    title: "Trade Confidently",
    description:
      "Apply strategies with mentorship guidance and actionable signals.",
    icon: CurrencyDollar,
  },
];

export function HowItWorks() {
  return (
    <section className="py-32 px-4 md:px-8 w-full max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium tracking-tighter text-white mb-6">
          Simple Steps to Start <br />
          <span className="text-gold">Trading Smarter.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
        {/* Connecting Line */}
        <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.8,
              delay: index * 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative flex flex-col items-center text-center"
          >
            <div className="w-24 h-24 rounded-full bg-surface border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] flex items-center justify-center mb-8 relative z-10 group">
              <div className="absolute inset-0 rounded-full bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-150 blur-xl" />
              <step.icon
                weight="duotone"
                className="w-10 h-10 text-gold relative z-10"
              />
            </div>

            <div className="text-sm font-mono text-zinc-500 mb-4">
              0{index + 1}
            </div>
            <h3 className="text-2xl font-display font-medium text-white mb-4">
              {step.title}
            </h3>
            <p className="text-zinc-400 leading-relaxed max-w-[30ch]">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mt-24 text-center">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-8 py-4 bg-gold text-background rounded-full font-medium text-lg shadow-[0_0_40px_-10px_rgba(250,204,21,0.5)]"
        >
          Start Your Journey
        </motion.button>
      </div>
    </section>
  );
}
