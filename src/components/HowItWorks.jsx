"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeftRight, ChevronDown, Plus, Search, Sparkles } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/data/marketplace";
import {
  ArchwayExchangeIllustration,
  EyebrowLabel,
  OrnamentalDivider,
} from "./Ornaments";

export default function HowItWorks({ onOpenListModal }) {
  const [showFields, setShowFields] = useState(false);

  return (
    <section
      id="how-it-works"
      className="ivory-section relative border-y border-gold/25 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading Block */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <EyebrowLabel>The Rite of Exchange</EyebrowLabel>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl">
            An Ancient Idea.{" "}
            <span className="italic font-normal text-burgundy">
              A New Way to Trade.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.05rem]">
            Four simple steps to turn what you have into what you desire.
          </p>
          <OrnamentalDivider className="mt-7" />
        </motion.div>

        {/* Steps Grid with Delicate Connecting Thread */}
        <div className="relative mt-16">
          {/* Desktop horizontal connecting gold line */}
          <div
            className="pointer-events-none absolute top-[134px] right-[12%] left-[12%] hidden border-t border-dashed border-gold/55 lg:block"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col"
              >
                {/* Vertical connector for mobile */}
                {index < HOW_IT_WORKS_STEPS.length - 1 && (
                  <span
                    className="pointer-events-none absolute -bottom-7 left-1/2 h-5 w-px -translate-x-1/2 border-l border-dashed border-gold/55 md:hidden"
                    aria-hidden="true"
                  />
                )}

                {/* Roman numeral pill badge above frame */}
                <div className="mb-3 flex items-center justify-center gap-2">
                  <span className="h-px w-5 bg-gold/45" aria-hidden="true" />
                  <span className="font-caps text-[10px] font-medium tracking-[0.22em] text-gold uppercase">
                    {step.number}
                  </span>
                  <span className="h-px w-5 bg-gold/45" aria-hidden="true" />
                </div>

                {/* Manuscript vignette frame */}
                <div className="relative mx-auto mb-5 flex h-44 w-full max-w-[230px] items-center justify-center rounded-full border border-gold/30 bg-ivory-soft/90 p-3 shadow-[inset_0_0_24px_rgba(173,135,72,0.08)] transition-transform duration-500 group-hover:-translate-y-1">
                  {step.number === "STEP 04" ? (
                    <ArchwayExchangeIllustration className="h-full w-full" />
                  ) : (
                    <div className="vignette-art-mask h-full w-full overflow-hidden rounded-full">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="h-full w-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}

                  {/* Decorative Roman Numeral Stamp */}
                  <span className="absolute -right-1 bottom-2 flex h-9 w-9 items-center justify-center rounded-full border border-gold/70 bg-parchment font-caps text-xs font-semibold text-burgundy shadow-sm">
                    {step.roman}
                  </span>
                </div>

                {/* Step Text Card */}
                <div className="flex flex-1 flex-col items-center border border-gold/25 bg-parchment/45 px-5 py-6 text-center transition-colors duration-300 group-hover:border-gold/55 group-hover:bg-parchment/70">
                  <p className="font-caps text-[10px] tracking-[0.2em] text-ink-muted uppercase">
                    {step.label}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.93rem] leading-[1.72] text-ink-soft">
                    {step.description}
                  </p>

                  {/* Step-specific interactive/illustrative miniature details */}
                  {index === 0 && (
                    <div className="mt-4 w-full border-t border-gold/25 pt-3.5">
                      <button
                        type="button"
                        onClick={() => setShowFields((prev) => !prev)}
                        className="mx-auto inline-flex cursor-pointer items-center gap-1.5 font-caps text-[10px] tracking-[0.16em] text-burgundy uppercase transition-colors hover:text-gold"
                      >
                        <span>{showFields ? "Hide Ledger Fields" : "View Listing Fields"}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-300 ${
                            showFields ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {showFields && (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-3 space-y-1.5 overflow-hidden text-left text-xs text-ink-muted"
                          >
                            {step.details.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-gold" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>

                      <button
                        type="button"
                        onClick={onOpenListModal}
                        className="mt-3 inline-flex cursor-pointer items-center gap-1.5 border border-gold/55 bg-ivory px-3.5 py-1.5 font-caps text-[10px] tracking-[0.15em] text-ink uppercase transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Draft a Listing</span>
                      </button>
                    </div>
                  )}

                  {index === 1 && (
                    <div className="mt-4 w-full border-t border-gold/25 pt-3.5">
                      <div className="flex items-center gap-2 border border-gold/40 bg-ivory/90 px-3 py-1.5 text-left text-[11px] text-ink-muted">
                        <Search className="h-3 w-3 shrink-0 text-gold" />
                        <span className="truncate italic">Vintage camera, novels…</span>
                      </div>
                    </div>
                  )}

                  {index === 2 && (
                    <div className="mt-4 w-full border-t border-gold/25 pt-3.5">
                      <div className="inline-flex items-center gap-2 border border-gold/40 bg-ivory/90 px-3 py-1.5 text-[11px] text-ink-soft">
                        <span className="font-display italic">Guitar</span>
                        <ArrowLeftRight className="h-3 w-3 text-gold" />
                        <span className="font-display italic">Camera</span>
                      </div>
                    </div>
                  )}

                  {index === 3 && (
                    <div className="mt-4 w-full border-t border-gold/25 pt-3.5">
                      <div className="inline-flex items-center gap-1.5 border border-olive/35 bg-olive/10 px-3 py-1.5 font-caps text-[9.5px] tracking-[0.16em] text-olive uppercase">
                        <Sparkles className="h-3 w-3 text-gold" />
                        <span>Agreed &amp; Exchanged</span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
