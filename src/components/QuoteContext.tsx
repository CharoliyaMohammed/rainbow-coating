"use client";

import React, { createContext, useContext, useState } from "react";

interface QuoteModalOptions {
  preselectedService?: string;
  preselectedRal?: string;
}

interface QuoteContextValue {
  isOpen: boolean;
  preselectedService: string;
  preselectedRal: string;
  openQuoteModal: (options?: QuoteModalOptions) => void;
  closeQuoteModal: () => void;
}

const QuoteContext = createContext<QuoteContextValue | undefined>(undefined);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState("");
  const [preselectedRal, setPreselectedRal] = useState("");

  const openQuoteModal = (options?: QuoteModalOptions) => {
    setPreselectedService(options?.preselectedService ?? "");
    setPreselectedRal(options?.preselectedRal ?? "");
    setIsOpen(true);
  };

  const closeQuoteModal = () => {
    setIsOpen(false);
  };

  return (
    <QuoteContext.Provider
      value={{
        isOpen,
        preselectedService,
        preselectedRal,
        openQuoteModal,
        closeQuoteModal,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuoteModal() {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuoteModal must be used inside QuoteProvider");
  }
  return ctx;
}
