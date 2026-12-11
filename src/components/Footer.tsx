import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";

export function Footer() {
  const featuredServices = servicesData.slice(0, 6);

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="rainbow-bar h-1 w-full" />
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-slate-400">
              {siteConfig.footerStatement}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Facility: {siteConfig.facilitySize}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition hover:text-cyan-400">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-cyan-400">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition hover:text-cyan-400">
                  All Powder Coating Services
                </Link>
              </li>
              <li>
                <Link href="/7-tank-process" className="transition hover:text-cyan-400">
                  7-Tank Phosphating Process
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-cyan-400">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {featuredServices.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={s.href ?? `/services/${s.slug}`}
                    className="inline-flex items-center gap-1 transition hover:text-cyan-400"
                  >
                    <span>{s.shortTitle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span className="text-slate-400">{siteConfig.address}</span>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="flex items-center gap-3 text-slate-300 transition hover:text-cyan-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-3 text-slate-300 transition hover:text-cyan-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-rose-400" />
                  <span>{siteConfig.phone}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 {siteConfig.name}. All rights reserved.
          </p>
          <p>Industrial &amp; Architectural Powder Coating Excellence</p>
        </div>
      </div>
    </footer>
  );
}
