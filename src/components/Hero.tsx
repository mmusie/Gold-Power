import { motion } from "motion/react";
import { ArrowRight, TrendUp } from "@phosphor-icons/react";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] w-full flex items-center overflow-hidden pt-20">
      {/* Background Image with Fade */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/tradingchart/1920/1080?blur=2"
          alt="Trading Chart Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface border border-white/5 mb-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
              Gold Power Indicator v2.0 Live
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-medium tracking-tighter leading-[0.9] text-white mb-6">
            Trade <span className="text-zinc-500">Smarter.</span>
            <br />
            Faster.
            <br />
            <span className="text-gold">Confidently.</span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-[45ch] mb-10">
            Get guidance from an expert mentor and the Gold Power Indicator —
            designed to help you spot high-probability trades with ease.
          </p>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-background rounded-full font-medium text-lg overflow-hidden"
          >
            <span className="relative z-10">Start Winning Today</span>
            <ArrowRight
              weight="bold"
              className="relative z-10 w-5 h-5 transition-transform group-hover:translate-x-1"
            />
            <div className="absolute inset-0 bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.button>
        </motion.div>

        {/* Right Asset - Abstract Trading UI */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:block relative w-full aspect-square max-w-lg ml-auto"
        >
          <div className="absolute inset-0 rounded-[2.5rem] bg-surface border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] overflow-hidden flex flex-col p-8">
            <div className="flex justify-between items-center mb-8">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-zinc-800" />
                <div className="w-3 h-3 rounded-full bg-zinc-800" />
                <div className="w-3 h-3 rounded-full bg-zinc-800" />
              </div>
              <div className="text-xs font-mono text-zinc-500">XAU/USD</div>
            </div>

            <div className="flex-1 relative">
              {/* Perpetual Micro-Interaction: Chart Line */}
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M0,80 Q20,70 40,85 T80,40 T100,20"
                  fill="none"
                  stroke="var(--color-gold)"
                  strokeWidth="2"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
                <motion.path
                  d="M0,80 Q20,70 40,85 T80,40 T100,20 L100,100 L0,100 Z"
                  fill="url(#gold-gradient)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.2 }}
                  transition={{ duration: 2, delay: 0.5 }}
                />
                <defs>
                  <linearGradient
                    id="gold-gradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="var(--color-gold)" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Floating Signal Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-1/4 right-1/4 bg-emerald/10 border border-emerald/20 text-emerald px-3 py-1.5 rounded-full flex items-center gap-2 backdrop-blur-md"
              >
                <TrendUp weight="bold" />
                <span className="text-xs font-mono font-bold">BUY SIGNAL</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
