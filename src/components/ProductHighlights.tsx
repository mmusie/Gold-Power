import { motion } from "motion/react";
import { CheckCircle, ArrowRight } from "@phosphor-icons/react";

export function ProductHighlights() {
  return (
    <section className="py-32 px-4 md:px-8 w-full max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        {/* Left: Mentor + Indicator */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gold/5 blur-3xl rounded-full opacity-50" />
          <div className="relative z-10 bg-surface border border-white/10 rounded-[2.5rem] p-10 md:p-14 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <h3 className="text-3xl md:text-4xl font-display font-medium tracking-tight text-white mb-8">
              Trading Mentor + <br />
              <span className="text-gold">Gold Power Indicator</span>
            </h3>

            <ul className="space-y-6 mb-12">
              {[
                "Personalized mentorship sessions",
                "Step-by-step guidance through live charts",
                "Exclusive indicator included to identify winning trades",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <CheckCircle
                    weight="fill"
                    className="w-6 h-6 text-gold shrink-0 mt-0.5"
                  />
                  <span className="text-zinc-300 text-lg leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-3 px-8 py-4 bg-white text-background rounded-full font-medium text-lg w-full justify-center"
            >
              Join the Program
              <ArrowRight
                weight="bold"
                className="w-5 h-5 transition-transform group-hover:translate-x-1"
              />
            </motion.button>
          </div>
        </motion.div>

        {/* Right: Indicator Only */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative z-10 p-10 md:p-14">
            <h3 className="text-3xl md:text-4xl font-display font-medium tracking-tight text-white mb-8">
              Gold Power <br />
              <span className="text-zinc-500">Indicator Only</span>
            </h3>

            <ul className="space-y-6 mb-12">
              {[
                "Spot precise entry & exit points",
                "Detect trends, reversals, and high-probability trades",
                "Seamless integration with TradingView",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full border border-zinc-700 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-zinc-500" />
                  </div>
                  <span className="text-zinc-400 text-lg leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-3 px-8 py-4 bg-surface border border-white/10 text-white hover:border-white/30 rounded-full font-medium text-lg w-full justify-center transition-colors"
            >
              Get the Indicator Now
              <ArrowRight
                weight="bold"
                className="w-5 h-5 transition-transform group-hover:translate-x-1"
              />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
