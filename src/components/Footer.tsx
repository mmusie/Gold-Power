import { motion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";

export function Footer() {
  return (
    <footer className="relative py-32 px-4 md:px-8 w-full max-w-7xl mx-auto overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-gold/10 to-transparent opacity-50 pointer-events-none" />

      <div className="relative z-10 bg-surface border border-white/10 rounded-[3rem] p-12 md:p-24 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

        <h2 className="text-5xl md:text-7xl lg:text-8xl font-display font-medium tracking-tighter text-white mb-8">
          Stop Guessing. <br />
          <span className="text-gold">Start Winning.</span>
        </h2>

        <p className="text-zinc-400 text-lg md:text-xl leading-relaxed max-w-[50ch] mx-auto mb-12">
          You have the potential to trade smarter and more confidently. With
          mentorship, actionable strategies, and the Gold Power Indicator,
          you'll always know what your next move should be. Your success starts
          now.
        </p>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group inline-flex items-center gap-3 px-10 py-5 bg-gold text-background rounded-full font-medium text-xl shadow-[0_0_50px_-10px_rgba(250,204,21,0.6)]"
        >
          Claim Your Spot Now
          <ArrowUpRight
            weight="bold"
            className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </motion.button>
      </div>

      <div className="mt-16 flex flex-col md:flex-row items-center justify-between text-zinc-500 text-sm">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <span className="w-2 h-2 rounded-full bg-gold" />
          Gold Power Trading &copy; {new Date().getFullYear()}
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Risk Disclosure
          </a>
        </div>
      </div>
    </footer>
  );
}
