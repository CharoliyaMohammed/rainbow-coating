import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, FlaskConical, Thermometer } from "lucide-react";
import { sevenTankSteps } from "@/data/process";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "7 Tank Phosphating Process",
  description: `Surface treatment process at ${siteConfig.name} — 8-step degreasing, derusting, activation, phosphating, and passivation line for superior powder coating adhesion.`,
};

export default function SevenTankProcessPage() {
  return (
    <div className="bg-slate-50">
      {/* Header */}
      <section className="bg-slate-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-400">
            <Link href="/" className="hover:text-cyan-400">
              Home
            </Link>{" "}
            / <span className="text-cyan-300">7-Tank Phosphating Process</span>
          </nav>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <FlaskConical className="h-3.5 w-3.5" />
            <span>Pre-Treatment Line</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            7 Tank Phosphating Process
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Surface treatment process — steps and purpose. Every metal component
            undergoes our controlled chemical pretreatment before electrostatic
            powder application.
          </p>
        </div>
      </section>

      {/* Visual Step Grid */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-14">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sevenTankSteps.map((step) => (
              <div
                key={step.stepNo}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 font-mono text-sm font-extrabold text-cyan-400">
                    0{step.stepNo}
                  </span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                </div>
                <h2 className="mt-4 text-lg font-bold text-slate-900">
                  {step.name}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {step.purpose}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Thermometer className="h-3.5 w-3.5 text-amber-500" />
                    {step.temperature}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Clock className="h-3.5 w-3.5 text-cyan-600" />
                    {step.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Complete Technical Reference Table */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-900 px-6 py-4 text-white">
              <h2 className="text-base font-bold sm:text-lg">
                Surface Treatment Process — Steps &amp; Purpose
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                  <tr>
                    <th className="px-6 py-3.5">Step No.</th>
                    <th className="px-6 py-3.5">Process Name</th>
                    <th className="px-6 py-3.5">Purpose / Function</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sevenTankSteps.map((step) => (
                    <tr key={step.stepNo} className="hover:bg-slate-50/80">
                      <td className="whitespace-nowrap px-6 py-4 font-mono font-bold text-cyan-700">
                        Step {step.stepNo}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 font-bold text-slate-900">
                        {step.name}
                      </td>
                      <td className="px-6 py-4 text-slate-600">{step.purpose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:flex-row sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Need 7-Tank Pre-Treated Powder Coating?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Get maximum corrosion protection and paint adhesion for MS &amp;
                industrial components.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
            >
              <span>Book Batch Processing</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
