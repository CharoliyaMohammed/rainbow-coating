import React from "react";

export default function ServiceDetailLoading() {
  return (
    <div className="min-h-[70vh] bg-slate-50">
      <div className="bg-slate-950 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-4">
          <div className="h-4 w-48 animate-pulse rounded bg-slate-800" />
          <div className="h-10 w-80 animate-pulse rounded-xl bg-slate-800" />
          <div className="h-4 w-full max-w-xl animate-pulse rounded bg-slate-800" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="h-64 w-full animate-pulse rounded-3xl bg-slate-200 sm:h-96" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-20 animate-pulse rounded-2xl bg-white border border-slate-200" />
              ))}
            </div>
            <div className="h-64 animate-pulse rounded-3xl bg-white border border-slate-200" />
          </div>
          <div className="lg:col-span-4 space-y-6">
            <div className="h-52 animate-pulse rounded-3xl bg-slate-900" />
            <div className="h-80 animate-pulse rounded-3xl bg-white border border-slate-200" />
          </div>
        </div>
      </div>
    </div>
  );
}
