"use client";

import React from "react";
import { FileText } from "lucide-react";
import { useQuoteModal } from "./QuoteContext";

export function ServiceQuoteButton({ serviceTitle }: { serviceTitle: string }) {
  const { openQuoteModal } = useQuoteModal();

  return (
    <button
      type="button"
      onClick={() => openQuoteModal({ preselectedService: serviceTitle })}
      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
    >
      <FileText className="h-4 w-4" />
      <span>Get Free Quote for This Service</span>
    </button>
  );
}
