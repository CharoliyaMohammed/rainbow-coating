import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Layers, Phone } from "lucide-react";
import { getServiceBySlug, servicesData } from "@/data/services";
import { siteConfig } from "@/config/site";
import { ServiceQuoteButton } from "@/components/ServiceQuoteButton";
import { SmartImage } from "@/components/SmartImage";

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <div className="bg-slate-50">
      {/* Header */}
      <section className="bg-slate-950 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-400">
            <Link href="/" className="hover:text-cyan-400">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/services" className="hover:text-cyan-400">
              Services
            </Link>{" "}
            / <span className="text-cyan-300">{service.title}</span>
          </nav>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Layers className="h-3.5 w-3.5" />
            <span>{service.category}</span>
          </div>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {service.summary}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Main Body */}
            <div className="lg:col-span-8 space-y-8">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
                <SmartImage
                  src={service.image}
                  alt={service.title}
                  eager
                  containerClassName="relative h-64 w-full overflow-hidden bg-slate-900 sm:h-96"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Technical Specs Row */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {service.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {spec.label}
                    </p>
                    <p className="mt-1 font-mono text-sm font-bold text-slate-900">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 space-y-6">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {service.title}
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-slate-600">
                  {service.description.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {service.composition && (
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Product Description (Composition)
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-slate-800">
                      {service.composition}
                    </p>
                  </div>
                )}

                {service.shadeRange && (
                  <div className="rounded-2xl border border-cyan-100 bg-cyan-50/50 p-5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-800">
                      Shade Range
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-slate-800">
                      {service.shadeRange}
                    </p>
                  </div>
                )}

                {/* Highlights / Features */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                    {service.highlightsLabel}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {service.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span className="font-medium">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Applications */}
                {service.applications && service.applications.length > 0 && (
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                      Applications
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.applications.map((app) => (
                        <span
                          key={app}
                          className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl space-y-4">
                <h3 className="text-lg font-bold">Need This Coating Service?</h3>
                <p className="text-sm text-slate-300">
                  Share your part dimensions, metal type, and RAL color shade for
                  a fast commercial quote.
                </p>
                <ServiceQuoteButton serviceTitle={service.title} />
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  <Phone className="h-4 w-4 text-amber-400" />
                  <span>{siteConfig.phone}</span>
                </a>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  All Coating Services
                </h3>
                <ul className="mt-4 space-y-1.5">
                  {servicesData.map((s) => {
                    const active = s.slug === service.slug;
                    return (
                      <li key={s.slug}>
                        <Link
                          href={s.href ?? `/services/${s.slug}`}
                          className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                            active
                              ? "bg-slate-900 text-white"
                              : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                          }`}
                        >
                          <span className="truncate">{s.title}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
