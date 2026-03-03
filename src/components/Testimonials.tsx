import { motion } from "motion/react";
import { Quotes } from "@phosphor-icons/react";

const testimonials = [
  {
    quote:
      "I was struggling to find consistent trades. Now I feel confident every day.",
    author: "Alex T.",
    role: "Day Trader",
  },
  {
    quote:
      "The mentorship plus the indicator is a game-changer. I finally understand the market.",
    author: "Sara L.",
    role: "Swing Trader",
  },
];

export function Testimonials() {
  return (
    <section className="py-32 px-4 md:px-8 w-full max-w-7xl mx-auto relative overflow-hidden">
      <div className="absolute inset-0 bg-gold/5 blur-[100px] rounded-full opacity-30 pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        <div className="lg:col-span-5">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium tracking-tighter text-white mb-6">
            Real Traders. <br />
            <span className="text-gold">Real Results.</span>
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-[40ch] mb-10">
            Don't just take our word for it. See how our mentorship and
            indicator have transformed the trading journeys of our members.
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 bg-surface border border-white/10 hover:border-gold/50 text-white rounded-full font-medium transition-colors"
          >
            See How You Can Succeed
          </motion.button>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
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
              className={`bg-surface p-8 rounded-[2rem] border border-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] flex flex-col justify-between ${index === 1 ? "sm:mt-16" : ""}`}
            >
              <Quotes weight="fill" className="w-10 h-10 text-gold/20 mb-6" />
              <p className="text-xl text-zinc-300 leading-relaxed mb-8">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-500 font-display font-medium">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-medium">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-zinc-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
