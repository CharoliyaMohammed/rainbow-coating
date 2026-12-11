import React from "react";

export default function ServicesLoading() {
  return (
    <div className="min-h-[70vh] bg-slate-50">
      <div className="bg-slate-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-4">
          <div className="h-4 w-40 animate-pulse rounded-full bg-slate-800" />
          <div className="h-10 w-80 animate-pulse rounded-xl bg-slate-800" />
          <div className="h-4 w-full max-w-lg animate-pulse rounded-lg bg-slate-800" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 space-y-8">
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-9 w-28 animate-pulse rounded-full bg-slate-200" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="aspect-[16/10] w-full animate-pulse bg-slate-200" />
              <div className="space-y-3 p-5">
                <div className="h-3 w-24 animate-pulse rounded bg-slate-200" />
                <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
                <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
