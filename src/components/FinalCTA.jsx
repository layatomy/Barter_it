"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EyebrowLabel, OrnamentalDivider, TarazuEmblem } from "./Ornaments";

export default function FinalCTA({ onOpenAuth }) {
  return (
    <section className="relative overflow-hidden bg-burgundy py-24 text-ivory sm:py-28 lg:py-32">
      {/* Subtle atmospheric Renaissance market painting backdrop */}
      <img
        src="/images/cta-market-dusk.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity sepia-[0.35]"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_50%,rgba(72,43,45,0.58)_0%,rgba(52,30,32,0.92)_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative border border-gold-light/55 px-6 py-14 text-center sm:px-12 sm:py-16 lg:py-20"
        >
          {/* Inner hairline gold border */}
          <div
            className="pointer-events-none absolute inset-2.5 border border-gold-light/28"
            aria-hidden="true"
          />

          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold-light/60 bg-burgundy-deep/65 text-gold-light">
            <TarazuEmblem className="h-8 w-8" />
          </div>

          <EyebrowLabel tone="light">Open Your Ledger</EyebrowLabel>

          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-6xl">
            Your Next Treasure{" "}
            <span className="italic font-normal text-gold-light">Awaits.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-[1.82] text-parchment/88 sm:text-[1.06rem]">
            Step into a marketplace where possessions find new owners, stories
            continue and every exchange opens a new possibility.
          </p>

          <OrnamentalDivider tone="light" className="my-8" />

          <button
            type="button"
            onClick={() => onOpenAuth("join")}
            className="group inline-flex cursor-pointer items-center gap-3 border border-gold-light bg-gold px-8 py-4 font-caps text-xs font-semibold uppercase tracking-[0.2em] text-burgundy-deep shadow-[0_14px_30px_-14px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-ivory hover:bg-ivory hover:text-burgundy"
          >
            <span>Join the Marketplace</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <p className="mt-5 font-display text-lg italic text-gold-pale/90">
            Your journey of exchange begins here.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
