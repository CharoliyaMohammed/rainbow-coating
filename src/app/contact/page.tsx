import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.name} for industrial and architectural powder coating quotes, RAL shade matching, and bulk orders.`,
};

export default function ContactPage() {
  return (
    <div className="bg-slate-50">
      <section className="bg-slate-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-xs font-semibold text-slate-400">
            <Link href="/" className="hover:text-cyan-400">
              Home
            </Link>{" "}
            / <span className="text-cyan-300">Contact Us</span>
          </nav>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Contact {siteConfig.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Get in touch with our coating specialists for custom industrial jobs,
            architectural extrusions, or bulk batch quotes.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Contact Info */}
            <div className="lg:col-span-5 space-y-5">
              <h2 className="text-2xl font-extrabold text-slate-900">
                Get in Touch
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Reach out by phone, email, or visit our facility. We respond
                promptly to all industrial and architectural inquiries.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-700">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Address
                    </h3>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-slate-800">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>

                <a
                  href={siteConfig.emailHref}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-cyan-300"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Mail Us
                    </h3>
                    <p className="mt-1 text-sm font-bold text-slate-900">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>

                <a
                  href={siteConfig.phoneHref}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-cyan-300"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-700">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Telephone
                    </h3>
                    <p className="mt-1 font-mono text-sm font-bold text-slate-900">
                      {siteConfig.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Working Hours
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {siteConfig.workingHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Send Your Inquiry
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Fill out the form below and our technical estimator will get
                  back to you.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Location Map */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  Visit Our Powder Coating Facility
                </h2>
                <p className="mt-0.5 text-sm text-slate-600">
                  {siteConfig.address}
                </p>
              </div>
              <a
                href={siteConfig.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-slate-800 sm:text-sm"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <div className="relative h-80 w-full bg-slate-100 sm:h-96">
              <iframe
                title={`${siteConfig.name} Location Map`}
                src={siteConfig.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
