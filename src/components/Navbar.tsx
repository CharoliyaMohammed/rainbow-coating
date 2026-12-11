"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Clock,
  ExternalLink,
  FlaskConical,
  Home,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/data/services";
import { useQuoteModal } from "./QuoteContext";
import { Tooltip } from "./Tooltip";

export function Navbar() {
  const pathname = usePathname();
  const { openQuoteModal } = useQuoteModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="sticky top-0 z-40 w-full">
        {/* Top Utility Bar (Desktop & Compact Mobile) */}
        <div className="border-b border-slate-800/80 bg-slate-950 text-[11px] text-slate-300 sm:text-xs">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 sm:px-6 sm:py-2">
            <div className="flex min-w-0 items-center gap-4 sm:gap-6">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex shrink-0 items-center gap-1.5 font-medium transition hover:text-cyan-400"
              >
                <Phone className="h-3 w-3 text-cyan-400 sm:h-3.5 sm:w-3.5" />
                <span>{siteConfig.phone}</span>
              </a>
              <a
                href={siteConfig.emailHref}
                className="hidden items-center gap-1.5 truncate transition hover:text-cyan-400 sm:inline-flex"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span className="truncate">{siteConfig.email}</span>
              </a>
            </div>
            <div className="flex shrink-0 items-center gap-3 text-slate-400">
              <a
                href={siteConfig.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-300 transition hover:text-cyan-400 lg:hidden"
              >
                <MapPin className="h-3 w-3 text-rose-400" />
                <span>Vasai East</span>
              </a>
              <span className="hidden lg:inline">{siteConfig.workingHours}</span>
              <span className="hidden h-3 w-px bg-slate-800 lg:inline-block" />
              <span className="hidden text-slate-300 lg:inline">
                Facility: {siteConfig.facilitySize}
              </span>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div
          className={`transition-all duration-200 ${
            scrolled
              ? "border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md"
              : "border-b border-slate-200/60 bg-white/95 backdrop-blur-md"
          }`}
        >
          <div className="rainbow-bar h-1 w-full" />
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3">
            <Link href="/" aria-label="Rainbow Coating Home" className="min-w-0 shrink-0">
              <BrandLogo darkText />
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
              <Link
                href="/"
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  isActive("/")
                    ? "bg-slate-900 text-white"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  isActive("/about")
                    ? "bg-slate-900 text-white"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                About
              </Link>

              {/* Services Mega Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setServicesDropdownOpen(true)}
                onMouseLeave={() => setServicesDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setServicesDropdownOpen((v) => !v)}
                  aria-expanded={servicesDropdownOpen}
                  className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                    isActive("/services")
                      ? "bg-slate-900 text-white"
                      : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      servicesDropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {servicesDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-1/2 top-full z-50 mt-2 w-[640px] -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
                    >
                      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-5 py-3">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Powder Coating Solutions
                        </p>
                        <Link
                          href="/services"
                          className="inline-flex items-center gap-1 text-xs font-bold text-cyan-700 hover:text-cyan-800"
                        >
                          All Powder Coating Services <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-1 p-3">
                        {servicesData.map((item) => (
                          <Link
                            key={item.slug}
                            href={item.href ?? `/services/${item.slug}`}
                            className="group flex items-center justify-between rounded-xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
                          >
                            <span className="truncate font-medium">{item.title}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-cyan-600 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/7-tank-process"
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  isActive("/7-tank-process")
                    ? "bg-slate-900 text-white"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                7-Tank Process
              </Link>

              <Link
                href="/contact"
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  isActive("/contact")
                    ? "bg-slate-900 text-white"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                Contact Us
              </Link>
            </nav>

            {/* Desktop CTA + Mobile Hamburger */}
            <div className="flex shrink-0 items-center gap-2">
              <Tooltip content="Request a fast coating estimate" position="bottom">
                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="hidden items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-slate-900/15 transition hover:bg-slate-800 sm:inline-flex"
                >
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  <span>Get Started</span>
                </button>
              </Tooltip>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-100 lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-Over Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            {/* Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative z-10 flex h-full w-[88vw] max-w-[340px] flex-col bg-white shadow-2xl"
            >
              <div className="rainbow-bar h-1 w-full shrink-0" />
              <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-4 py-3">
                <Link href="/" onClick={() => setMobileOpen(false)}>
                  <BrandLogo darkText />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800 transition hover:bg-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                <nav className="space-y-1.5" aria-label="Mobile Menu Links">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      isActive("/")
                        ? "bg-slate-900 text-white"
                        : "bg-slate-50/80 text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Home className="h-4 w-4 text-cyan-500" />
                      Home
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>

                  <Link
                    href="/about"
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      isActive("/about")
                        ? "bg-slate-900 text-white"
                        : "bg-slate-50/80 text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Building2 className="h-4 w-4 text-amber-500" />
                      About Us
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>

                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50/80">
                    <button
                      type="button"
                      onClick={() => setMobileServicesExpanded((v) => !v)}
                      className={`flex w-full items-center justify-between px-3.5 py-2.5 text-sm font-semibold transition ${
                        isActive("/services")
                          ? "bg-slate-900 text-white"
                          : "text-slate-800 hover:bg-slate-100"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Layers className="h-4 w-4 text-cyan-600" />
                        Services ({servicesData.length})
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileServicesExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileServicesExpanded && (
                      <div className="space-y-1 border-t border-slate-200 bg-white p-2">
                        <Link
                          href="/services"
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-lg bg-cyan-50 px-3 py-2 text-xs font-bold text-cyan-800"
                        >
                          All Powder Coating Services →
                        </Link>
                        {servicesData.map((s) => (
                          <Link
                            key={s.slug}
                            href={s.href ?? `/services/${s.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                          >
                            {s.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <Link
                    href="/7-tank-process"
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      isActive("/7-tank-process")
                        ? "bg-slate-900 text-white"
                        : "bg-slate-50/80 text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <FlaskConical className="h-4 w-4 text-emerald-600" />
                      7-Tank Phosphating Process
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>

                  <Link
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                      isActive("/contact")
                        ? "bg-slate-900 text-white"
                        : "bg-slate-50/80 text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <MapPin className="h-4 w-4 text-rose-500" />
                      Contact Us &amp; Map
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </nav>

                {/* Facility Info Card (eliminates empty space) */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Workshop &amp; Hours
                  </p>
                  <p className="text-xs leading-relaxed text-slate-700">
                    {siteConfig.address}
                  </p>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                    <Clock className="h-3.5 w-3.5 text-cyan-600" />
                    {siteConfig.workingHours}
                  </p>
                  <a
                    href={siteConfig.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 hover:text-cyan-800"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Pinned Bottom Action Bar inside Mobile Drawer */}
              <div className="shrink-0 border-t border-slate-200 bg-slate-50 p-4 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openQuoteModal();
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white shadow-md"
                >
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  <span>Request a Coating Quote</span>
                </button>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-800"
                  >
                    <Phone className="h-3.5 w-3.5 text-emerald-600" />
                    {siteConfig.phone}
                  </a>
                  <a
                    href={siteConfig.emailHref}
                    className="inline-flex items-center gap-1.5 truncate font-medium text-slate-700"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                    <span className="truncate">{siteConfig.email}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
