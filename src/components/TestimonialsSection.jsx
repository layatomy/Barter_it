"use client";

import { motion } from "framer-motion";
import { ArrowLeftRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/marketplace";
import { EyebrowLabel, OrnamentalDivider } from "./Ornaments";

function TraderPortrait({ name, colorClass }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-gold/75 ${colorClass} font-display text-lg font-semibold tracking-wider text-ivory shadow-inner`}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

const PORTRAIT_TONES = [
  "bg-burgundy",
  "bg-olive",
  "bg-ink",
  "bg-[#694932]",
];

export default function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="parchment-section relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <EyebrowLabel>Merchant Journals</EyebrowLabel>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl">
            Words from the{" "}
            <span className="italic font-normal text-burgundy">Marketplace</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.05rem]">
            Stories of unexpected discoveries and meaningful exchanges.
          </p>
          <OrnamentalDivider className="mt-7" />
        </motion.div>

        {/* Vintage Journal Leaves */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-9">
          {TESTIMONIALS.map((review, index) => (
            <motion.figure
              key={review.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`manuscript-card corner-ornament relative flex flex-col justify-between bg-ivory p-7 transition-all duration-500 hover:rotate-0 hover:-translate-y-1 hover:border-gold sm:p-9 ${review.tilt}`}
            >
              {/* Top Folio Header */}
              <div className="flex items-center justify-between border-b border-gold/25 pb-3.5">
                <span className="font-caps text-[10px] tracking-[0.2em] text-ink-muted uppercase">
                  {review.folio}
                </span>
                <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-gold text-gold"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              {/* Quote */}
              <div className="relative my-6">
                <span
                  className="pointer-events-none absolute -top-5 -left-2 font-display text-7xl leading-none text-gold/28 select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <blockquote className="relative pl-5 font-display text-[1.45rem] italic leading-[1.48] text-ink sm:text-[1.58rem]">
                  {review.quote}
                </blockquote>
              </div>

              {/* Author Footer */}
              <figcaption className="mt-auto flex flex-col gap-3 border-t border-gold/25 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3.5">
                  <TraderPortrait
                    name={review.author}
                    colorClass={PORTRAIT_TONES[index % PORTRAIT_TONES.length]}
                  />
                  <div>
                    <p className="font-display text-xl font-semibold leading-tight text-ink">
                      &mdash; {review.author}
                    </p>
                    <p className="font-caps text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                      {review.role}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 self-start border border-gold/35 bg-parchment/70 px-2.5 py-1 text-[10.5px] text-ink-soft sm:self-auto">
                  <ArrowLeftRight className="h-3 w-3 shrink-0 text-gold" />
                  <span className="italic">{review.exchange}</span>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
