# TARAZU — Renaissance-Inspired Barter Marketplace

A modern digital barter marketplace frontend inspired by ancient Renaissance trading towns. Exchange possessions directly with fellow traders without money, wrapped in warm parchment tones, antique brass accents, classical serif typography, and oil-painting artwork.

## Features

- **Renaissance Hero Section** — Full-viewport editorial hero featuring an antique brass weighing scale (*Tarazu*) oil-painting illustration balancing a classical guitar against an antique analogue clock, with subtle scroll parallax and floating motion.
- **How It Works** — Four illustrated steps guiding visitors from listing possessions to discovering treasures, proposing an exchange, and completing the barter (with expandable listing-field ledger).
- **Interactive Marketplace Preview** — Live search (`"What treasure are you looking for?"`), category filters (`Electronics`, `Musical Instruments`, `Books`, `Fashion`, `Furniture`, `Collectibles`), 8 antique-catalogue item cards, and an interactive `"List Possession"` modal that adds items to your session ledger.
- **Exchange Proposals & Provenance** — Click any item to inspect its full provenance card, or request an exchange by offering one of your own listed possessions in return.
- **Merchant's Codex (FAQ)** — Expandable accordion answering common barter questions, plus an `"Ask the Marketplace"` modal.
- **Merchant Journals (Testimonials)** — Vintage paper cards styled as journal entries with star ratings and exchange footnotes.
- **Responsive Design** — Tailored layouts for desktop, tablet, and mobile with a smooth hamburger menu.

## Tech Stack

- **Next.js 15** (App Router) & **React 19**
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**
- **Google Fonts** — Cinzel, Cormorant Garamond, and Lora

## Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

To create a production build:

```bash
npm run build
npm start
```

> **Note:** This is a frontend showcase using local mock data and in-session state for listings, offers, questions, and sign-in confirmations.
