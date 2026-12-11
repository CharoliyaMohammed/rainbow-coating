import type { Metadata } from "next";
import Link from "next/link";
import { ServicesClient } from "@/components/ServicesClient";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "All Powder Coating Services",
  description: `Explore all 13 industrial and architectural powder coating services offered by ${siteConfig.name}.`,
};

export default function ServicesPage() {
  return (
    <div className="bg-slate-50">
      <section className="bg-slate-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-400">
            <Link href="/" className="hover:text-cyan-400">
              Home
            </Link>{" "}
            / <span className="text-cyan-300">All Powder Coating Services</span>
          </nav>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            All Powder Coating Services
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Precision electrostatic powder coating across mild steel, aluminium,
            wood-effect, anti-microbial, RAL color shades, Akzo Nobel, and Jotun
            systems.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ServicesClient />
        </div>
      </section>
    </div>
  );
}
