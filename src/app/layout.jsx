import { Cinzel, Cormorant_Garamond, Lora } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata = {
  title: "TARAZU — The Renaissance Barter Marketplace",
  description:
    "Where every possession finds a new story. Exchange treasures directly with fellow traders in a marketplace inspired by ancient trading towns.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${lora.variable}`}
    >
      <body className="paper-grain min-h-screen bg-parchment text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
