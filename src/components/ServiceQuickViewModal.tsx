"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, FileText, X } from "lucide-react";
import { ServiceItem } from "@/data/services";
import { useQuoteModal } from "./QuoteContext";
import { SmartImage } from "./SmartImage";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";

interface ServiceQuickViewModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceQuickViewModal({
  service,
  onClose,
}: ServiceQuickViewModalProps) {
  const { openQuoteModal } = useQuoteModal();
  useBodyScrollLock(Boolean(service));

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
            className="relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/10"
          >
            <div className="rainbow-bar h-1.5 w-full shrink-0" />
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 bg-white px-5 py-3.5 sm:px-6">
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-cyan-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-cyan-800">
                  {service.category}
                </span>
                <h2
                  id="quick-view-title"
                  className="mt-0.5 truncate text-base font-extrabold text-slate-900 sm:text-lg"
                >
                  {service.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick view"
                className="shrink-0 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain">
              <div className="relative h-48 w-full bg-slate-900 sm:h-60">
                <SmartImage
                  src={service.image}
                  alt={service.title}
                  eager
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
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
                    <FileText className="h-4 w-4 text-cyan-400" />
                    <span>Get Free Quote</span>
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
