"use client";

import { useState } from "react";
import { INITIAL_LISTINGS, MY_DEFAULT_OFFERS } from "@/data/marketplace";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import HowItWorks from "./HowItWorks";
import MarketplacePreview from "./MarketplacePreview";
import FAQSection from "./FAQSection";
import TestimonialsSection from "./TestimonialsSection";
import FinalCTA from "./FinalCTA";
import Footer from "./Footer";
import {
  AskQuestionModal,
  AuthModal,
  ExchangeModal,
  ItemDetailModal,
  ListItemModal,
  NoticeModal,
} from "./MarketplaceModals";

export default function TarazuApp() {
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [myOffers, setMyOffers] = useState(MY_DEFAULT_OFFERS);

  const [authModal, setAuthModal] = useState({ open: false, mode: "join" });
  const [inspectedItem, setInspectedItem] = useState(null);
  const [exchangeItem, setExchangeItem] = useState(null);
  const [listModalOpen, setListModalOpen] = useState(false);
  const [questionModalOpen, setQuestionModalOpen] = useState(false);
  const [noticeKey, setNoticeKey] = useState(null);

  const handleAddItem = (newItem) => {
    setListings((prev) => [newItem, ...prev]);
    setMyOffers((prev) => [
      {
        id: newItem.id,
        title: newItem.title,
        category: newItem.category,
        condition: newItem.condition,
        approxValue: newItem.approxValue,
      },
      ...prev,
    ]);
  };

  return (
    <>
      <Navbar
        onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
      />

      <main>
        <HeroSection />
        <HowItWorks onOpenListModal={() => setListModalOpen(true)} />
        <MarketplacePreview
          listings={listings}
          onRequestExchange={(item) => setExchangeItem(item)}
          onInspectItem={(item) => setInspectedItem(item)}
          onOpenListModal={() => setListModalOpen(true)}
        />
        <FAQSection onOpenQuestionModal={() => setQuestionModalOpen(true)} />
        <TestimonialsSection />
        <FinalCTA onOpenAuth={(mode) => setAuthModal({ open: true, mode })} />
      </main>

      <Footer onOpenNotice={(key) => setNoticeKey(key)} />

      {/* Interactive Modals */}
      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
      />
      <ItemDetailModal
        item={inspectedItem}
        onClose={() => setInspectedItem(null)}
        onRequestExchange={(item) => setExchangeItem(item)}
      />
      <ExchangeModal
        item={exchangeItem}
        myOffers={myOffers}
        onClose={() => setExchangeItem(null)}
      />
      <ListItemModal
        isOpen={listModalOpen}
        onClose={() => setListModalOpen(false)}
        onAddItem={handleAddItem}
      />
      <AskQuestionModal
        isOpen={questionModalOpen}
        onClose={() => setQuestionModalOpen(false)}
      />
      <NoticeModal
        noticeKey={noticeKey}
        onClose={() => setNoticeKey(null)}
      />
    </>
  );
}
