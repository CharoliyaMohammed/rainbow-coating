"use client";

import React, { useState } from "react";
import { Palette, Sparkles } from "lucide-react";
import { ralSwatches, RalSwatch } from "@/data/ral-colors";
import { useQuoteModal } from "./QuoteContext";
import { Tooltip } from "./Tooltip";

type FinishType = "High Gloss" | "Satin Matte" | "Fine Texture";

export function RalShadeExplorer() {
  const { openQuoteModal } = useQuoteModal();
  const [selected, setSelected] = useState<RalSwatch>(ralSwatches[2]);
  const [finish, setFinish] = useState<FinishType>("High Gloss");

  return (
    <section className="bg-slate-950 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Copy & Swatch Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
              <Palette className="h-3.5 w-3.5" />
              <span>Interactive RAL Shade Studio</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Precision RAL Color Shades &amp; Surface Finishes
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              Preview popular industrial and architectural RAL shades across Gloss,
              Satin Matte, and Fine Texture finishes before requesting your batch quote.
            </p>

            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6 sm:gap-3">
              {ralSwatches.map((swatch) => {
                const active = swatch.code === selected.code;
                return (
                  <Tooltip key={swatch.code} content={`${swatch.code} • ${swatch.name}`} position="top" className="w-full">
                    <button
                      type="button"
                      onClick={() => setSelected(swatch)}
                      aria-label={`Select ${swatch.code} ${swatch.name}`}
                      className={`group flex w-full flex-col items-start rounded-xl border p-2 text-left transition ${
                        active
                          ? "border-cyan-400 bg-slate-900 ring-2 ring-cyan-400/30"
                          : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                      }`}
                    >
                      <span
                        className="h-9 w-full rounded-lg ring-1 ring-white/15 transition-transform group-hover:scale-[1.03]"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="mt-2 whitespace-nowrap font-mono text-[10px] font-semibold text-slate-300">
                        {swatch.code}
                      </span>
                    </button>
                  </Tooltip>
                );
              })}
            </div>
          </div>

          {/* Right Live Coating Preview Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-2xl">
              <div
                className="relative flex h-56 items-end p-6 transition-colors duration-300"
                style={{ backgroundColor: selected.hex }}
              >
                {finish === "High Gloss" && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/30" />
                )}
                {finish === "Satin Matte" && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/5 to-black/20" />
                )}
                {finish === "Fine Texture" && (
                  <div
                    className="pointer-events-none absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1px)",
                      backgroundSize: "4px 4px",
                    }}
                  />
                )}
                <div className="relative z-10 rounded-xl bg-slate-950/75 px-4 py-2.5 backdrop-blur-md ring-1 ring-white/15">
                  <p className="font-mono text-xs font-semibold text-cyan-300">
                    {selected.code} • {selected.category}
                  </p>
                  <p className="text-lg font-bold text-white">{selected.name}</p>
                </div>
              </div>

              <div className="space-y-5 p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Surface Texture Preview
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {(["High Gloss", "Satin Matte", "Fine Texture"] as FinishType[]).map(
                      (f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setFinish(f)}
                          className={`rounded-lg px-2.5 py-2 text-xs font-semibold transition ${
                            finish === f
                              ? "bg-white text-slate-950"
                              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                          }`}
                        >
                          {f}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal({
                      preselectedService: "Coating Service In Ral Color Shade",
                      preselectedRal: `${selected.code} - ${selected.name}`,
                    })
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Request Quote for {selected.code}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
