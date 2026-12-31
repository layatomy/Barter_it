"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeftRight,
  Calendar,
  MapPin,
  Plus,
  Search,
  User,
  X,
} from "lucide-react";
import { CATEGORIES } from "@/data/marketplace";
import { EyebrowLabel, OrnamentalDivider } from "./Ornaments";

export default function MarketplacePreview({
  listings,
  onRequestExchange,
  onInspectItem,
  onOpenListModal,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(true);

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return listings.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.owner.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [listings, searchQuery, activeCategory]);

  const displayedListings = showAll
    ? filteredListings
    : filteredListings.slice(0, 6);

  const handleExploreAll = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setShowAll(true);
  };

  return (
    <section
      id="explore"
      className="parchment-section relative py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <EyebrowLabel>The Town Ledger</EyebrowLabel>
          <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl">
            Discover the{" "}
            <span className="italic font-normal text-burgundy">Treasures</span>{" "}
            of the Town
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-[1.05rem]">
            Every possession has a story. Perhaps one of them is waiting for you.
          </p>
          <OrnamentalDivider className="mt-7" />
        </motion.div>

        {/* Search & Filter Ledger Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="mt-12 border border-gold/40 bg-ivory/80 p-4 shadow-[0_12px_30px_-24px_rgba(57,41,31,0.45)] sm:p-5"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search input */}
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-gold"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What treasure are you looking for?"
                aria-label="Search marketplace treasures"
                className="w-full border border-gold/45 bg-ivory-soft py-3 pr-10 pl-11 text-sm text-ink placeholder:italic placeholder:text-ink-muted/80 transition-colors focus:border-burgundy focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer p-1 text-ink-muted hover:text-burgundy"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between gap-4 lg:justify-end">
              <span className="font-caps text-[10px] tracking-[0.18em] text-ink-muted uppercase">
                {filteredListings.length}{" "}
                {filteredListings.length === 1 ? "Treasure" : "Treasures"} Listed
              </span>

              <button
                type="button"
                onClick={onOpenListModal}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 border border-burgundy/80 bg-transparent px-4 py-2.5 font-caps text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>List Possession</span>
              </button>
            </div>
          </div>

          {/* Category Filter Ribbon */}
          <div
            className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto border-t border-gold/25 pt-4"
            role="tablist"
            aria-label="Filter treasures by category"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 cursor-pointer border px-4 py-2 font-caps text-[10px] font-medium uppercase tracking-[0.16em] transition-all duration-300 ${
                    active
                      ? "border-burgundy bg-burgundy text-ivory shadow-sm"
                      : "border-gold/35 bg-parchment/55 text-ink-soft hover:border-gold hover:bg-ivory hover:text-ink"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Product Grid */}
        {displayedListings.length === 0 ? (
          <div className="manuscript-card mt-12 bg-ivory/75 px-6 py-16 text-center">
            <p className="font-display text-3xl italic text-ink">
              No treasures match that inquiry.
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              Try another keyword or clear your category ledger to view all items.
            </p>
            <button
              type="button"
              onClick={handleExploreAll}
              className="mt-6 cursor-pointer border border-burgundy bg-burgundy px-6 py-3 font-caps text-[11px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink"
            >
              View All Possessions
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {displayedListings.map((item, idx) => (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.04, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="manuscript-card group flex flex-col bg-ivory p-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_20px_38px_-22px_rgba(57,41,31,0.45)]"
                >
                  {/* Large Product Photograph Frame */}
                  <button
                    type="button"
                    onClick={() => onInspectItem(item)}
                    className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden border border-gold/30 bg-parchment text-left"
                    aria-label={`Inspect ${item.title}`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover sepia-[0.18] contrast-[1.03] transition-transform duration-700 group-hover:scale-105 group-hover:sepia-[0.06]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-80"
                      aria-hidden="true"
                    />
                    {/* Category Tag */}
                    <span className="absolute top-2.5 left-2.5 border border-gold/55 bg-ivory/92 px-2.5 py-1 font-caps text-[9px] font-medium uppercase tracking-[0.16em] text-ink backdrop-blur-[2px]">
                      {item.category}
                    </span>
                    {/* Condition Ribbon */}
                    <span className="absolute right-2.5 bottom-2.5 border border-ivory/40 bg-burgundy/90 px-2.5 py-0.5 font-caps text-[9px] uppercase tracking-[0.14em] text-ivory">
                      {item.condition}
                    </span>
                  </button>

                  {/* Antique Catalogue Details */}
                  <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
                    <button
                      type="button"
                      onClick={() => onInspectItem(item)}
                      className="cursor-pointer text-left"
                    >
                      <h3 className="font-display text-[1.45rem] font-semibold leading-tight text-ink transition-colors group-hover:text-burgundy">
                        {item.title}
                      </h3>
                    </button>

                    {/* Owner + Date Row */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-muted">
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3 w-3 text-gold" />
                        <span>{item.owner}</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-gold" />
                        <span>{item.purchaseDate}</span>
                      </span>
                    </div>

                    <p className="mt-3 line-clamp-2 text-[0.87rem] leading-relaxed text-ink-soft">
                      {item.description}
                    </p>

                    {/* Location & Action */}
                    <div className="mt-auto pt-4">
                      <div className="mb-3 flex items-center justify-between border-t border-gold/25 pt-3 text-[11px] text-ink-muted">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-gold" />
                          <span>{item.location}</span>
                        </span>
                        <span className="font-display text-xs italic text-ink-soft">
                          Est. {item.approxValue}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRequestExchange(item)}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 border border-ink/80 bg-transparent px-4 py-2.5 font-caps text-[10px] font-medium uppercase tracking-[0.17em] text-ink transition-all duration-300 hover:border-burgundy hover:bg-burgundy hover:text-ivory"
                      >
                        <ArrowLeftRight className="h-3.5 w-3.5" />
                        <span>Request an Exchange</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={handleExploreAll}
            className="inline-flex cursor-pointer items-center gap-3 border border-gold/75 bg-ivory px-8 py-4 font-caps text-[11px] font-medium uppercase tracking-[0.2em] text-ink shadow-[0_12px_24px_-18px_rgba(57,41,31,0.5)] transition-all duration-300 hover:border-burgundy hover:bg-burgundy hover:text-ivory"
          >
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
            <span>Explore All Possessions</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
