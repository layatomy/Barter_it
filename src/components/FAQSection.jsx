"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquareQuote, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/marketplace";
import { EyebrowLabel, OrnamentalDivider } from "./Ornaments";

export default function FAQSection({ onOpenQuestionModal }) {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  return (
    <section
      id="questions"
      className="ivory-section relative border-y border-gold/25 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <EyebrowLabel>The Merchant&apos;s Codex</EyebrowLabel>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl">
            Questions from{" "}
            <span className="italic font-normal text-burgundy">
              Fellow Traders
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.05rem]">
            Every good trade begins with understanding.
          </p>
          <OrnamentalDivider className="mt-7" />
        </motion.div>

        {/* Antique Manuscript Accordion Panel */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="manuscript-frame corner-ornament mt-12 bg-ivory-soft p-5 sm:p-8 lg:p-10"
        >
          <div className="divide-y divide-gold/30">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    id={`btn-${item.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`panel-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="w-7 shrink-0 font-caps text-xs font-semibold tracking-[0.14em] text-gold">
                        {item.roman}.
                      </span>
                      <span
                        className={`font-display text-xl font-semibold leading-snug transition-colors sm:text-2xl ${
                          isOpen ? "text-burgundy" : "text-ink group-hover:text-burgundy"
                        }`}
                      >
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-burgundy bg-burgundy text-ivory"
                          : "border-gold/55 bg-parchment/60 text-gold group-hover:border-burgundy group-hover:text-burgundy"
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`panel-${item.id}`}
                        role="region"
                        aria-labelledby={`btn-${item.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-11 pr-4 text-[0.98rem] leading-[1.82] text-ink-soft sm:pr-12">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom Prompt */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 text-center sm:flex-row sm:gap-6">
          <p className="font-display text-2xl italic text-ink-soft">
            Still have questions?
          </p>
          <button
            type="button"
            onClick={onOpenQuestionModal}
            className="inline-flex cursor-pointer items-center gap-2.5 border border-burgundy bg-burgundy px-6 py-3 font-caps text-[11px] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:border-ink hover:bg-ink"
          >
            <MessageSquareQuote className="h-4 w-4 text-gold-light" />
            <span>Ask the Marketplace</span>
          </button>
        </div>
      </div>
    </section>
  );
}
