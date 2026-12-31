"use client";

import { Camera, Globe, Mail, Share2 } from "lucide-react";
import { BRAND } from "@/data/marketplace";
import { OrnamentalDivider, TarazuEmblem } from "./Ornaments";

const SOCIALS = [
  { label: "Gallery", icon: Camera, href: "#explore" },
  { label: "Journal", icon: Globe, href: "#reviews" },
  { label: "Mail", icon: Mail, key: "contact" },
  { label: "Share", icon: Share2, href: "#explore" },
];

export default function Footer({ onOpenNotice }) {
  return (
    <footer className="border-t border-gold/40 bg-olive text-parchment">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-12 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3.5 text-ivory">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-light/60 bg-olive-deep text-gold-light">
                <TarazuEmblem className="h-6 w-6" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-caps text-xl font-semibold tracking-[0.22em]">
                  {BRAND.name}
                </span>
                <span className="mt-1 font-caps text-[9px] tracking-[0.28em] text-gold-pale/80 uppercase">
                  {BRAND.subtitle}
                </span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-[1.8] text-parchment/78">
              A modern digital barter marketplace inspired by the warmth, craft,
              and trust of ancient Renaissance trading towns. Exchange directly,
              without money.
            </p>
          </div>

          {/* Marketplace Links */}
          <div className="md:col-span-2">
            <h3 className="font-caps text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
              Marketplace
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-parchment/80">
              <li>
                <a href="#how-it-works" className="transition-colors hover:text-gold-light">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#explore" className="transition-colors hover:text-gold-light">
                  Explore Marketplace
                </a>
              </li>
              <li>
                <a href="#questions" className="transition-colors hover:text-gold-light">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition-colors hover:text-gold-light">
                  Reviews
                </a>
              </li>
            </ul>
          </div>

          {/* Guild & Policies */}
          <div className="md:col-span-3">
            <h3 className="font-caps text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
              The Guild
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-parchment/80">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenNotice("contact")}
                  className="cursor-pointer transition-colors hover:text-gold-light"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenNotice("privacy")}
                  className="cursor-pointer transition-colors hover:text-gold-light"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenNotice("terms")}
                  className="cursor-pointer transition-colors hover:text-gold-light"
                >
                  Terms and Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="md:col-span-2">
            <h3 className="font-caps text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
              Dispatches
            </h3>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {SOCIALS.map(({ label, icon: Icon, href, key }) =>
                key ? (
                  <button
                    key={label}
                    type="button"
                    onClick={() => onOpenNotice(key)}
                    aria-label={label}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold-light/40 bg-olive-deep/60 text-gold-pale transition-all duration-300 hover:border-gold-light hover:bg-gold hover:text-olive-deep"
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ) : (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-light/40 bg-olive-deep/60 text-gold-pale transition-all duration-300 hover:border-gold-light hover:bg-gold hover:text-olive-deep"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              )}
            </div>
          </div>
        </div>

        <OrnamentalDivider tone="light" width="max-w-full" className="my-10 opacity-60" />

        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="font-display text-lg italic text-gold-pale">
            &ldquo;{BRAND.tagline}&rdquo;
          </p>
          <p className="font-caps text-[10px] tracking-[0.18em] text-parchment/60 uppercase">
            &copy; {new Date().getFullYear()} {BRAND.name} Barter Guild &middot; Frontend Showcase
          </p>
        </div>
      </div>
    </footer>
  );
}
