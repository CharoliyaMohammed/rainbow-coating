"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, X } from "lucide-react";
import { ServiceItem } from "@/data/services";
import { useQuoteModal } from "./QuoteContext";
import { SmartImage } from "./SmartImage";

interface ServiceQuickViewModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceQuickViewModal({
  service,
  onClose,
}: ServiceQuickViewModalProps) {
  const { openQuoteModal } = useQuoteModal();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && service) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/10"
          >
            <div className="rainbow-bar h-1.5 w-full" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute right-4 top-5 z-20 rounded-full bg-slate-950/70 p-2 text-white backdrop-blur transition hover:bg-slate-950"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="max-h-[85vh] overflow-y-auto">
              <div className="relative h-56 w-full bg-slate-900 sm:h-64">
                <SmartImage
                  src={service.image}
                  alt={service.title}
                  eager
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="inline-block rounded-full bg-cyan-500/20 px-3 py-0.5 text-xs font-semibold text-cyan-300 ring-1 ring-cyan-400/30">
                    {service.category}
                  </span>
                  <h2
                    id="quick-view-title"
                    className="mt-1.5 text-xl font-extrabold text-white sm:text-2xl"
                  >
                    {service.title}
                  </h2>
                </div>
              </div>

              <div className="space-y-6 p-6">
                <p className="text-sm leading-relaxed text-slate-600">
                  {service.description[0]}
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {service.specs.map((sp) => (
                    <div
                      key={sp.label}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {sp.label}
                      </p>
                      <p className="mt-0.5 font-mono text-xs font-semibold text-slate-900">
                        {sp.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Highlights */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {service.highlightsLabel}
                  </h3>
                  <ul className="mt-2.5 space-y-2">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 border-t border-slate-100 pt-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      const title = service.title;
                      onClose();
                      openQuoteModal({ preselectedService: title });
                    }}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    <Sparkles className="h-4 w-4 text-amber-400" />
                    <span>Request Quote</span>
                  </button>
                  <Link
                    href={service.href ?? `/services/${service.slug}`}
                    onClick={onClose}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
                  >
                    <span>Full Service Page</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
