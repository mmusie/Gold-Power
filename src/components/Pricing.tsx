import { motion } from "motion/react";
import { Check, Star } from "@phosphor-icons/react";

const plans = [
  {
    name: "Indicator Only",
    price: "$99",
    period: "/month",
    description: "Powerful tools for independent traders.",
    features: [
      "Powerful TradingView indicator",
      "Alerts and strategy signals",
      "Regular updates & support",
    ],
    highlight: false,
    cta: "Get Indicator",
  },
  {
    name: "Mentor + Indicator",
    price: "$299",
    period: "/month",
    description: "The complete package for serious traders.",
    features: [
      "Full mentorship program",
      "Gold Power Indicator included",
      "Access to private trading community",
      "Live weekly Q&A sessions",
    ],
    highlight: true,
    cta: "Join the Program",
  },
];

export function Pricing() {
  return (
    <section className="py-32 px-4 md:px-8 w-full max-w-7xl mx-auto relative">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium tracking-tighter text-white mb-6">
          Plans That Work for <br />
          <span className="text-gold">Every Trader.</span>
        </h2>
        <p className="text-zinc-400 text-lg leading-relaxed max-w-[40ch] mx-auto">
          Choose the path that fits your trading style and goals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-center">
        {plans.map((plan, index) => (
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
            className={`relative p-10 rounded-[2.5rem] border overflow-hidden ${
              plan.highlight
                ? "bg-surface border-gold/30 shadow-[inset_0_1px_0_rgba(250,204,21,0.2)] md:-translate-y-4"
                : "bg-surface border-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
            }`}
          >
            {plan.highlight && (
              <div className="absolute top-0 right-0 bg-gold text-background text-xs font-bold px-4 py-1 rounded-bl-xl tracking-wider uppercase flex items-center gap-1">
                <Star weight="fill" className="w-3 h-3" />
                Most Popular
              </div>
            )}

            <div className="mb-8">
              <h3 className="text-2xl font-display font-medium text-white mb-2">
                {plan.name}
              </h3>
              <p className="text-zinc-400">{plan.description}</p>
            </div>

            <div className="mb-10 flex items-baseline gap-2">
              <span className="text-5xl font-display font-medium text-white">
                {plan.price}
              </span>
              <span className="text-zinc-500">{plan.period}</span>
            </div>

            <ul className="space-y-5 mb-12">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-4">
                  <Check
                    weight="bold"
                    className={`w-5 h-5 shrink-0 mt-0.5 ${plan.highlight ? "text-gold" : "text-zinc-500"}`}
                  />
                  <span className="text-zinc-300">{feature}</span>
                </li>
              ))}
            </ul>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-4 rounded-full font-medium text-lg transition-colors ${
                plan.highlight
                  ? "bg-gold text-background hover:bg-gold/90 shadow-[0_0_30px_-10px_rgba(250,204,21,0.4)]"
                  : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
              }`}
            >
              {plan.cta}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
