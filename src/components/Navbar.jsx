"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BRAND } from "@/data/marketplace";
import { TarazuEmblem } from "./Ornaments";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Explore", href: "#explore" },
  { label: "Questions", href: "#questions" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar({ onOpenAuth }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "border-b border-gold/35 bg-parchment/95 shadow-[0_8px_28px_-18px_rgba(57,41,31,0.4)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
        aria-label="Primary navigation"
      >
        {/* Left: Emblem + Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-3 text-ink transition-opacity hover:opacity-85"
          aria-label={`${BRAND.name} home`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/55 bg-ivory/70 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-ivory">
            <TarazuEmblem className="h-6 w-6" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-caps text-lg font-semibold tracking-[0.22em] text-ink sm:text-xl">
              {BRAND.name}
            </span>
            <span className="mt-1 font-caps text-[9px] tracking-[0.28em] text-ink-muted uppercase">
              {BRAND.subtitle}
            </span>
          </span>
        </a>

        {/* Right: Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          <ul className="flex items-center gap-6 xl:gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative py-1 font-caps text-[11px] font-medium uppercase tracking-[0.16em] text-ink/85 transition-colors hover:text-burgundy"
                >
                  {link.label}
                  <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <span className="h-5 w-px bg-gold/40" aria-hidden="true" />

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenAuth("signin")}
              className="cursor-pointer font-caps text-[11px] font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:text-gold"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth("join")}
              className="cursor-pointer border border-burgundy bg-burgundy px-5 py-2.5 font-caps text-[11px] font-medium uppercase tracking-[0.16em] text-ivory transition-all duration-300 hover:border-gold hover:bg-ink hover:text-ivory"
            >
              Join the Marketplace
            </button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-gold/45 bg-ivory/75 text-ink transition-colors hover:border-gold lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden border-t border-gold/30 bg-ivory/98 backdrop-blur-md lg:hidden"
          >
            <div className="mx-auto max-w-7xl px-6 py-6">
              <ul className="flex flex-col divide-y divide-gold/20">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-3.5 font-caps text-xs uppercase tracking-[0.2em] text-ink transition-colors hover:text-gold"
                    >
                      <span>{link.label}</span>
                      <span className="h-1.5 w-1.5 rotate-45 border border-gold/70" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth("signin");
                  }}
                  className="w-full cursor-pointer border border-gold/65 bg-transparent px-5 py-3 font-caps text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:bg-parchment"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAuth("join");
                  }}
                  className="w-full cursor-pointer border border-burgundy bg-burgundy px-5 py-3.5 font-caps text-xs uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink"
                >
                  Join the Marketplace
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
