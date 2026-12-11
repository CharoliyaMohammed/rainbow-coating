"use client";

import React from "react";
import { Phone, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useQuoteModal } from "./QuoteContext";
import { Tooltip } from "./Tooltip";

export function FloatingQuickActions() {
  const { isOpen, openQuoteModal } = useQuoteModal();

  if (isOpen) return null;

  return (
    <div className="fixed bottom-5 right-4 z-30 flex items-center gap-2.5 sm:bottom-6 sm:right-6">
      <Tooltip content={`Call ${siteConfig.phone}`} position="top">
        <a
          href={siteConfig.phoneHref}
          aria-label={`Call ${siteConfig.phone}`}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/30 ring-2 ring-white transition hover:scale-105 hover:bg-emerald-500"
        >
          <Phone className="h-5 w-5" />
        </a>
      </Tooltip>

      <Tooltip content="Get instant powder coating quote" position="top">
        <button
          type="button"
          onClick={() => openQuoteModal()}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-slate-900 px-4 text-xs font-bold text-white shadow-xl shadow-slate-900/30 ring-2 ring-white/80 transition hover:scale-[1.03] hover:bg-slate-800 sm:text-sm"
        >
          <Sparkles className="h-4 w-4 text-amber-400" />
          <span>Get Quote</span>
        </button>
      </Tooltip>
    </div>
  );
}
