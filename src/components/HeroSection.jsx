"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Compass } from "lucide-react";
import { EyebrowLabel } from "./Ornaments";

export default function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Gentle parallax motion for the Renaissance scale painting
  const artY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="parchment-hero-bg relative flex min-h-screen items-center overflow-x-clip pt-24 pb-16 sm:pt-28 lg:pb-20"
    >
      {/* Subtle antique corner hairlines framing the hero viewport */}
      <div
        className="pointer-events-none absolute inset-x-6 top-24 bottom-8 hidden border border-gold/18 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 left-6 hidden h-6 w-6 border-t border-l border-gold/65 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 right-6 hidden h-6 w-6 border-t border-r border-gold/65 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-8 left-6 hidden h-6 w-6 border-b border-l border-gold/65 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-6 bottom-8 hidden h-6 w-6 border-r border-b border-gold/65 lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* LEFT COLUMN: Literary Hero Copy */}
        <div className="order-1 lg:col-span-6 lg:pr-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <EyebrowLabel className="mb-6">
              An Age-Old Art of Exchange, Reimagined
            </EyebrowLabel>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2.75rem] font-semibold leading-[1.04] tracking-[-0.01em] text-ink sm:text-6xl xl:text-[4.65rem]"
          >
            Where Every{" "}
            <span className="italic font-normal text-burgundy">Possession</span>{" "}
            Finds a New Story.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-[1.82] text-ink-soft sm:text-[1.06rem]"
          >
            Welcome to a marketplace beyond money. Exchange what you no longer
            need for something you&apos;ve always wanted. Discover treasures, meet
            fellow traders and give your possessions a new purpose.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#explore"
              className="group inline-flex items-center justify-center gap-2.5 border border-burgundy bg-burgundy px-7 py-4 font-caps text-xs font-medium uppercase tracking-[0.18em] text-ivory shadow-[0_14px_26px_-16px_rgba(72,43,45,0.65)] transition-all duration-300 hover:border-ink hover:bg-ink"
            >
              <span>Enter the Marketplace</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#how-it-works"
              className="group inline-flex items-center justify-center gap-2.5 border border-gold/75 bg-ivory/65 px-7 py-4 font-caps text-xs font-medium uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:border-ink hover:bg-ivory"
            >
              <Compass className="h-4 w-4 text-gold transition-transform duration-500 group-hover:rotate-45" />
              <span>Discover How It Works</span>
            </a>
          </motion.div>

          {/* Decorative Motto Line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.48 }}
            className="mt-8 flex max-w-md items-center gap-3.5"
          >
            <span className="h-px w-10 bg-gold/70" aria-hidden="true" />
            <p className="font-display text-base italic tracking-wide text-ink-muted sm:text-lg">
              Trade fairly. Exchange freely. Discover endlessly.
            </p>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Museum-Quality Renaissance Tarazu Painting */}
        <div className="order-2 lg:col-span-6">
          <motion.div
            style={{ y: artY, scale: artScale }}
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[560px]"
          >
            {/* Soft golden chiaroscuro aura behind the brass scale */}
            <div
              className="pointer-events-none absolute inset-6 rounded-full bg-gold/18 blur-3xl"
              aria-hidden="true"
            />

            {/* Gentle breathing float on the central plate */}
            <motion.figure
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="hero-art-mask relative aspect-square w-full overflow-hidden">
                <img
                  src="/images/hero-tarazu.jpg"
                  alt="Renaissance oil painting of an antique brass Tarazu weighing scale balancing a classical wooden guitar against an ornate antique analogue clock"
                  className="h-full w-full object-cover mix-blend-multiply brightness-[1.03] contrast-[1.04]"
                />
              </div>

              <figcaption className="mt-1 flex items-center justify-center gap-2.5 text-center">
                <span className="h-px w-6 bg-gold/55" aria-hidden="true" />
                <span className="font-caps text-[10px] tracking-[0.22em] text-ink-muted uppercase">
                  Plate I &middot; The Balance of Exchange
                </span>
                <span className="h-px w-6 bg-gold/55" aria-hidden="true" />
              </figcaption>
            </motion.figure>
          </motion.div>
        </div>
      </div>

      {/* Delicate bottom fade divider */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
