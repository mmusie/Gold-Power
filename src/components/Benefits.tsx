import { motion } from "motion/react";
import {
  ChartLineUp,
  MapTrifold,
  UserFocus,
  Wrench,
} from "@phosphor-icons/react";

const benefits = [
  {
    title: "Real-Time Insights",
    description:
      "Spot profitable trades the moment they happen with live alerts.",
    icon: ChartLineUp,
    colSpan: "md:col-span-2",
  },
  {
    title: "Step-by-Step Strategy",
    description: "A clear, actionable plan that eliminates guesswork.",
    icon: MapTrifold,
    colSpan: "md:col-span-1",
  },
  {
    title: "Direct Support",
    description:
      "1-on-1 guidance from an experienced trader who knows the market.",
    icon: UserFocus,
    colSpan: "md:col-span-1",
  },
  {
    title: "Advanced Tools",
    description: "The Gold Power Indicator keeps you ahead of the curve.",
    icon: Wrench,
    colSpan: "md:col-span-2",
  },
];

export function Benefits() {
  return (
    <section className="py-32 px-4 md:px-8 w-full max-w-7xl mx-auto relative">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
        {/* Left: Sticky Header */}
        <div className="md:col-span-5 md:sticky md:top-32">
          <h2 className="text-4xl md:text-5xl font-display font-medium tracking-tighter leading-tight mb-6">
            Your Shortcut to <br />
            <span className="text-gold">Smarter Trading.</span>
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-[40ch] mb-10">
            Stop guessing and start trading with confidence. With personalized
            mentorship and our advanced Gold Power Indicator, you get everything
            you need to succeed.
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-surface border border-white/10 hover:border-gold/50 text-white rounded-full font-medium transition-colors"
          >
            Claim Your Spot Now
          </motion.button>
        </div>

        {/* Right: Bento Grid */}
        <div className="md:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-4">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group relative bg-surface p-8 rounded-[2rem] border border-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden ${benefit.colSpan}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-background border border-white/10 flex items-center justify-center mb-6 text-gold">
                  <benefit.icon weight="duotone" className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-medium text-white mb-3">
                  {benefit.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
