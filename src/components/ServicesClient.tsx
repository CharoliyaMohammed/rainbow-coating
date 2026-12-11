"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { ServiceCategory, ServiceItem, servicesData } from "@/data/services";
import { ServiceCard } from "./ServiceCard";
import { ServiceQuickViewModal } from "./ServiceQuickViewModal";

const CATEGORIES: ("All" | ServiceCategory)[] = [
  "All",
  "Architectural",
  "Industrial & Metal",
  "Specialty Finishes",
  "Brand Certified",
  "Pre-Treatment",
];

export function ServicesClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ServiceCategory>("All");
  const [quickViewService, setQuickViewService] = useState<ServiceItem | null>(null);

  const filtered = servicesData.filter((s) => {
    const matchesCat = category === "All" || s.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.summary.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                category === cat
                  ? "bg-slate-900 text-white shadow-md"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search coating services..."
            aria-label="Search coating services"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-base font-bold text-slate-900">
            No matching services found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your search or selecting &ldquo;All&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <ServiceCard
              key={service.slug}
              service={service}
              onQuickView={setQuickViewService}
            />
          ))}
        </div>
      )}

      <ServiceQuickViewModal
        service={quickViewService}
        onClose={() => setQuickViewService(null)}
      />
    </>
  );
}
