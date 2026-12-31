"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeftRight,
  Calendar,
  Check,
  MapPin,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { CATEGORIES, NOTICE_CONTENT } from "@/data/marketplace";
import { OrnamentalDivider, TarazuEmblem } from "./Ornaments";

function ModalShell({ isOpen, onClose, title, subtitle, maxWidth = "max-w-lg", children }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/60 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`manuscript-frame corner-ornament relative max-h-[90vh] w-full ${maxWidth} overflow-y-auto bg-ivory p-6 sm:p-8`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center border border-gold/45 bg-parchment/70 text-ink transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <h3 className="font-display text-3xl font-semibold leading-tight text-ink">
                {title}
              </h3>
              {subtitle && (
                <p className="mt-1.5 text-sm italic text-ink-muted">{subtitle}</p>
              )}
            </div>

            <div className="mt-6">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function AuthModal({ isOpen, initialMode = "join", onClose }) {
  const [mode, setMode] = useState(initialMode);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setSubmitted(false);
  }, [initialMode, isOpen]);

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={mode === "join" ? "Join the Marketplace" : "Sign In to Your Ledger"}
      subtitle={
        mode === "join"
          ? "Become a member of the Tarazu Barter Guild."
          : "Return to your active offers and listed possessions."
      }
    >
      {submitted ? (
        <div className="border border-olive/35 bg-olive/10 p-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-ivory text-olive">
            <Check className="h-5 w-5" />
          </div>
          <p className="font-display text-2xl font-semibold text-ink">
            {mode === "join" ? "Welcome to the Town" : "Ledger Opened"}
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            This is a frontend showcase—no account is required to browse items or
            draft exchange proposals.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-5 cursor-pointer border border-burgundy bg-burgundy px-6 py-2.5 font-caps text-[10px] uppercase tracking-[0.18em] text-ivory hover:bg-ink"
          >
            Continue Exploring
          </button>
        </div>
      ) : (
        <>
          <div className="mb-5 grid grid-cols-2 border border-gold/40 bg-parchment/60 p-1">
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={`cursor-pointer py-2 font-caps text-[10px] uppercase tracking-[0.18em] transition-colors ${
                mode === "signin"
                  ? "bg-burgundy text-ivory"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode("join")}
              className={`cursor-pointer py-2 font-caps text-[10px] uppercase tracking-[0.18em] transition-colors ${
                mode === "join"
                  ? "bg-burgundy text-ivory"
                  : "text-ink-soft hover:text-ink"
              }`}
            >
              Join Guild
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4"
          >
            {mode === "join" && (
              <div>
                <label className="mb-1.5 block font-caps text-[10px] tracking-[0.18em] text-ink-muted uppercase">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Siddharth Nair"
                  className="w-full border border-gold/45 bg-ivory-soft px-3.5 py-2.5 text-sm text-ink focus:border-burgundy focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-1.5 block font-caps text-[10px] tracking-[0.18em] text-ink-muted uppercase">
                Email Address
              </label>
              <input
                required
                type="email"
                placeholder="merchant@example.com"
                className="w-full border border-gold/45 bg-ivory-soft px-3.5 py-2.5 text-sm text-ink focus:border-burgundy focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block font-caps text-[10px] tracking-[0.18em] text-ink-muted uppercase">
                Passphrase
              </label>
              <input
                required
                type="password"
                placeholder="••••••••"
                className="w-full border border-gold/45 bg-ivory-soft px-3.5 py-2.5 text-sm text-ink focus:border-burgundy focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full cursor-pointer border border-burgundy bg-burgundy py-3.5 font-caps text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-ink"
            >
              {mode === "join" ? "Create Merchant Ledger" : "Enter Marketplace"}
            </button>
          </form>
        </>
      )}
    </ModalShell>
  );
}

export function ItemDetailModal({ item, onClose, onRequestExchange }) {
  return (
    <ModalShell
      isOpen={Boolean(item)}
      onClose={onClose}
      title={item?.title || ""}
      subtitle={item ? `${item.category} · Listed by ${item.owner}` : ""}
      maxWidth="max-w-2xl"
    >
      {item && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
          <div className="sm:col-span-6">
            <div className="overflow-hidden border border-gold/40 bg-parchment">
              <img
                src={item.image}
                alt={item.title}
                className="aspect-[4/3] w-full object-cover sepia-[0.12]"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              <span className="border border-gold/40 bg-parchment/70 px-2.5 py-1 font-caps text-[10px] tracking-[0.14em] uppercase text-ink">
                {item.condition}
              </span>
              <span className="inline-flex items-center gap-1 border border-gold/30 px-2.5 py-1">
                <MapPin className="h-3 w-3 text-gold" />
                {item.location}
              </span>
              <span className="inline-flex items-center gap-1 border border-gold/30 px-2.5 py-1">
                <Calendar className="h-3 w-3 text-gold" />
                {item.purchaseDate}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:col-span-6">
            <p className="text-sm leading-[1.78] text-ink-soft">
              {item.description}
            </p>

            <div className="mt-4 border-t border-gold/25 pt-3.5 text-xs leading-relaxed text-ink-muted">
              <p className="font-caps text-[9.5px] tracking-[0.18em] text-gold uppercase">
                Provenance &amp; Notes
              </p>
              <p className="mt-1.5 text-ink-soft">{item.notes}</p>
            </div>

            <div className="mt-4 border border-gold/35 bg-parchment/55 p-3 text-xs">
              <div className="flex items-center justify-between text-ink-muted">
                <span>Approx. Original Value</span>
                <span className="font-display text-base font-semibold text-ink">
                  {item.approxValue}
                </span>
              </div>
              <div className="mt-2 border-t border-gold/25 pt-2">
                <span className="font-caps text-[9px] tracking-[0.16em] text-gold uppercase">
                  Owner Would Welcome
                </span>
                <p className="mt-0.5 italic text-ink-soft">{item.seeking}</p>
              </div>
            </div>

            <div className="mt-auto pt-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestExchange(item);
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-2 border border-burgundy bg-burgundy px-5 py-3 font-caps text-[11px] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink"
              >
                <ArrowLeftRight className="h-4 w-4 text-gold-light" />
                <span>Request an Exchange</span>
              </button>
              <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-ink-muted">
                <User className="h-3 w-3 text-gold" />
                <span>{item.ownerSince}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

export function ExchangeModal({ item, myOffers, onClose, onConfirmExchange }) {
  const [selectedOfferId, setSelectedOfferId] = useState(myOffers[0]?.id || "");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setSelectedOfferId(myOffers[0]?.id || "");
    setNote("");
    setSent(false);
  }, [item, myOffers]);

  const chosenOffer = myOffers.find((o) => o.id === selectedOfferId);

  return (
    <ModalShell
      isOpen={Boolean(item)}
      onClose={onClose}
      title="Propose an Exchange"
      subtitle={item ? `Offering a trade to ${item.owner}` : ""}
      maxWidth="max-w-xl"
    >
      {item &&
        (sent ? (
          <div className="border border-olive/35 bg-olive/10 p-6 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-burgundy text-gold-light shadow">
              <Sparkles className="h-6 w-6" />
            </div>
            <p className="font-display text-3xl font-semibold text-ink">
              Proposal Sealed &amp; Dispatched
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Your offer of <strong>{chosenOffer?.title}</strong> for{" "}
              <strong>{item.title}</strong> has been drafted for {item.owner}.
              (Frontend demo confirmation.)
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 cursor-pointer border border-burgundy bg-burgundy px-6 py-2.5 font-caps text-[10px] uppercase tracking-[0.18em] text-ivory hover:bg-ink"
            >
              Return to Marketplace
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              onConfirmExchange?.(item, chosenOffer);
            }}
            className="space-y-5"
          >
            {/* Visual Balance Strip */}
            <div className="flex items-center justify-between gap-3 border border-gold/40 bg-parchment/60 p-4">
              <div className="min-w-0 flex-1">
                <span className="font-caps text-[9px] tracking-[0.18em] text-ink-muted uppercase">
                  You Seek
                </span>
                <p className="truncate font-display text-xl font-semibold text-ink">
                  {item.title}
                </p>
                <p className="text-[11px] text-ink-muted">Est. {item.approxValue}</p>
              </div>
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold bg-ivory text-gold">
                <TarazuEmblem className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1 text-right">
                <span className="font-caps text-[9px] tracking-[0.18em] text-ink-muted uppercase">
                  You Offer
                </span>
                <p className="truncate font-display text-xl font-semibold text-burgundy">
                  {chosenOffer?.title || "Select item"}
                </p>
                <p className="text-[11px] text-ink-muted">
                  Est. {chosenOffer?.approxValue || "—"}
                </p>
              </div>
            </div>

            {/* Choose possession */}
            <div>
              <p className="mb-2 font-caps text-[10px] tracking-[0.18em] text-ink-muted uppercase">
                Select One of Your Listed Possessions
              </p>
              <div className="space-y-2">
                {myOffers.map((offer) => {
                  const selected = offer.id === selectedOfferId;
                  return (
                    <button
                      type="button"
                      key={offer.id}
                      onClick={() => setSelectedOfferId(offer.id)}
                      className={`flex w-full cursor-pointer items-center justify-between border px-4 py-3 text-left transition-colors ${
                        selected
                          ? "border-burgundy bg-burgundy/8 text-ink"
                          : "border-gold/35 bg-ivory-soft text-ink-soft hover:border-gold"
                      }`}
                    >
                      <div>
                        <p className="font-display text-lg font-semibold leading-tight text-ink">
                          {offer.title}
                        </p>
                        <p className="text-[11px] text-ink-muted">
                          {offer.category} &middot; {offer.condition}
                        </p>
                      </div>
                      <span className="font-display text-sm italic text-ink-soft">
                        {offer.approxValue}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block font-caps text-[10px] tracking-[0.18em] text-ink-muted uppercase">
                Note to {item.owner} (Optional)
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Share a brief story about your item or suggest how you'd like to coordinate the exchange..."
                className="w-full border border-gold/45 bg-ivory-soft p-3 text-sm text-ink placeholder:italic placeholder:text-ink-muted/75 focus:border-burgundy focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 border border-burgundy bg-burgundy py-3.5 font-caps text-[11px] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-ink"
            >
              <ArrowLeftRight className="h-4 w-4 text-gold-light" />
              <span>Send Exchange Request</span>
            </button>
          </form>
        ))}
    </ModalShell>
  );
}

export function ListItemModal({ isOpen, onClose, onAddItem }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Collectibles");
  const [condition, setCondition] = useState("Fine Condition");
  const [purchaseDate, setPurchaseDate] = useState("2021");
  const [approxValue, setApproxValue] = useState("₹15,000");
  const [location, setLocation] = useState("Jaipur");
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (isOpen) setDone(false);
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddItem({
      id: `user-${Date.now()}`,
      title: title.trim(),
      category,
      owner: "You (Guest Trader)",
      ownerInitials: "YT",
      ownerSince: "Listed just now",
      condition,
      purchaseDate,
      approxValue,
      location,
      image: "/images/item-astrolabe.jpg",
      description:
        description.trim() ||
        "Carefully kept personal treasure offered directly for a meaningful barter exchange.",
      notes: notes.trim() || "Open to discussing fair exchanges with fellow members.",
      seeking: "Open to thoughtful exchange offers",
    });
    setTitle("");
    setDescription("");
    setNotes("");
    setDone(true);
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Offer What You Own"
      subtitle="Add a possession to the marketplace ledger (preview session)."
      maxWidth="max-w-xl"
    >
      {done ? (
        <div className="border border-olive/35 bg-olive/10 p-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-ivory text-olive">
            <Check className="h-5 w-5" />
          </div>
          <p className="font-display text-2xl font-semibold text-ink">
            Entered into the Town Ledger
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Your treasure now appears in the Explore grid and can also be offered
            in exchange requests during this session.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-5 cursor-pointer border border-burgundy bg-burgundy px-6 py-2.5 font-caps text-[10px] uppercase tracking-[0.18em] text-ivory hover:bg-ink"
          >
            View Marketplace
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block font-caps text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                Product Name
              </label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Brass Desk Lamp"
                className="w-full border border-gold/45 bg-ivory-soft px-3 py-2.5 text-sm text-ink focus:border-burgundy focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-caps text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-gold/45 bg-ivory-soft px-3 py-2.5 text-sm text-ink focus:border-burgundy focus:outline-none"
              >
                {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block font-caps text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                Condition
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full border border-gold/45 bg-ivory-soft px-3 py-2.5 text-sm text-ink focus:border-burgundy focus:outline-none"
              >
                <option>Heirloom Care</option>
                <option>Excellent</option>
                <option>Fine Condition</option>
                <option>Very Good</option>
                <option>Restored</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-caps text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                Purchase Date
              </label>
              <input
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
                placeholder="e.g. Oct 2021"
                className="w-full border border-gold/45 bg-ivory-soft px-3 py-2.5 text-sm text-ink focus:border-burgundy focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-caps text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                Approx. Original Price
              </label>
              <input
                value={approxValue}
                onChange={(e) => setApproxValue(e.target.value)}
                placeholder="₹15,000"
                className="w-full border border-gold/45 bg-ivory-soft px-3 py-2.5 text-sm text-ink focus:border-burgundy focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block font-caps text-[10px] tracking-[0.16em] text-ink-muted uppercase">
              Location
            </label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City or town"
              className="w-full border border-gold/45 bg-ivory-soft px-3 py-2.5 text-sm text-ink focus:border-burgundy focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block font-caps text-[10px] tracking-[0.16em] text-ink-muted uppercase">
              Description
            </label>
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the craftsmanship, history, and what makes it special..."
              className="w-full border border-gold/45 bg-ivory-soft px-3 py-2 text-sm text-ink focus:border-burgundy focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block font-caps text-[10px] tracking-[0.16em] text-ink-muted uppercase">
              Additional Information
            </label>
            <input
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Accessories included, preferred trade items, pickup notes..."
              className="w-full border border-gold/45 bg-ivory-soft px-3 py-2.5 text-sm text-ink focus:border-burgundy focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer border border-burgundy bg-burgundy py-3.5 font-caps text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-ink"
          >
            Publish to Marketplace Ledger
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function AskQuestionModal({ isOpen, onClose }) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (isOpen) setSent(false);
  }, [isOpen]);

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="Ask the Marketplace"
      subtitle="Submit a question to fellow traders and guild stewards."
    >
      {sent ? (
        <div className="border border-olive/35 bg-olive/10 p-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold bg-ivory text-olive">
            <Check className="h-5 w-5" />
          </div>
          <p className="font-display text-2xl font-semibold text-ink">
            Inquiry Received
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Your question has been placed on the guild notice board for this
            frontend preview.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-5 cursor-pointer border border-burgundy bg-burgundy px-6 py-2.5 font-caps text-[10px] uppercase tracking-[0.18em] text-ivory hover:bg-ink"
          >
            Close
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="space-y-4"
        >
          <div>
            <label className="mb-1.5 block font-caps text-[10px] tracking-[0.16em] text-ink-muted uppercase">
              Your Name
            </label>
            <input
              required
              placeholder="e.g. Rohan"
              className="w-full border border-gold/45 bg-ivory-soft px-3.5 py-2.5 text-sm text-ink focus:border-burgundy focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block font-caps text-[10px] tracking-[0.16em] text-ink-muted uppercase">
              Your Question
            </label>
            <textarea
              required
              rows={3}
              placeholder="Ask about fair valuation, exchange etiquette, or item listings..."
              className="w-full border border-gold/45 bg-ivory-soft p-3 text-sm text-ink focus:border-burgundy focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full cursor-pointer border border-burgundy bg-burgundy py-3.5 font-caps text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-ink"
          >
            Post Question
          </button>
        </form>
      )}
    </ModalShell>
  );
}

export function NoticeModal({ noticeKey, onClose }) {
  const info = noticeKey ? NOTICE_CONTENT[noticeKey] : null;
  return (
    <ModalShell
      isOpen={Boolean(info)}
      onClose={onClose}
      title={info?.title || ""}
      subtitle={info?.subtitle || ""}
    >
      {info && (
        <div>
          <OrnamentalDivider className="mb-5" width="max-w-[200px]" />
          <p className="text-sm leading-[1.85] text-ink-soft">{info.body}</p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 cursor-pointer border border-gold/65 bg-parchment/70 px-6 py-2.5 font-caps text-[10px] uppercase tracking-[0.18em] text-ink transition-colors hover:bg-burgundy hover:text-ivory"
          >
            Understood
          </button>
        </div>
      )}
    </ModalShell>
  );
}
