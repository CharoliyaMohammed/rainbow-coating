import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Phone,
  ShieldCheck,
  Target,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { SmartImage } from "@/components/SmartImage";

export const metadata: Metadata = {
  title: "About Company",
  description: `Learn about ${siteConfig.name} — our 6,300 Sq/ft powder coating facility, vision, and commitment to durable industrial & architectural finishes.`,
};

export default function AboutPage() {
  return (
    <div className="bg-slate-50">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-400">
            <Link href="/" className="hover:text-cyan-400">
              Home
            </Link>{" "}
            / <span className="text-cyan-300">About Us</span>
          </nav>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            About {siteConfig.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {siteConfig.tagline}. Delivering high-quality industrial and
            architectural surface finishing solutions.
          </p>
        </div>
      </section>

      {/* Main About Content */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-800">
                <ShieldCheck className="h-3.5 w-3.5" />
                Who We Are
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Your Trusted Partner in Advanced Powder Coating Solutions
              </h2>

              <div className="space-y-4 text-base leading-relaxed text-slate-600">
                {siteConfig.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Key Stats Cards */}
              <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Land Size
                      </p>
                      <p className="font-mono text-xl font-extrabold text-slate-900">
                        {siteConfig.facilitySize}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={siteConfig.phoneHref}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-cyan-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Call Us
                      </p>
                      <p className="font-mono text-lg font-extrabold text-slate-900">
                        {siteConfig.phone}
                      </p>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Sidebar: Image + Why Choose + Vision */}
            <div className="lg:col-span-5 space-y-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
                <SmartImage
                  src="/images/services/about.jpg"
                  alt="Rainbow Coating Facility"
                  eager
                  containerClassName="relative h-64 w-full overflow-hidden bg-slate-900"
                  className="h-full w-full object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 text-cyan-700">
                    <Target className="h-5 w-5" />
                    <h3 className="text-sm font-bold uppercase tracking-wider">
                      Our Vision
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {siteConfig.vision}
                  </p>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-900 p-6 text-white shadow-xl">
                <h3 className="text-base font-bold">
                  Why Choose {siteConfig.name}
                </h3>
                <ul className="mt-4 space-y-3">
                  {siteConfig.whyChooseUs.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-4 border-t border-slate-800">
                  <Link
                    href="/services"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
