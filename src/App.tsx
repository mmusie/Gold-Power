/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from "./components/Hero";
import { Benefits } from "./components/Benefits";
import { ProductHighlights } from "./components/ProductHighlights";
import { HowItWorks } from "./components/HowItWorks";
import { Testimonials } from "./components/Testimonials";
import { Pricing } from "./components/Pricing";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <main className="min-h-screen bg-background text-zinc-300 font-sans selection:bg-gold selection:text-background overflow-x-hidden">
      <Hero />
      <Benefits />
      <ProductHighlights />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />
    </main>
  );
}
