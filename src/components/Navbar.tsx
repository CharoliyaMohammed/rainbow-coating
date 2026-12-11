"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Mail,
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

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Utility Bar */}
      <div className="hidden border-b border-slate-800/80 bg-slate-950 text-xs text-slate-300 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <div className="flex items-center gap-6">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-1.5 transition hover:text-cyan-400"
            >
              <Phone className="h-3.5 w-3.5 text-cyan-400" />
              <span>{siteConfig.phone}</span>
            </a>
            <a
              href={siteConfig.emailHref}
              className="inline-flex items-center gap-1.5 transition hover:text-cyan-400"
            >
              <Mail className="h-3.5 w-3.5 text-amber-400" />
              <span>{siteConfig.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>{siteConfig.workingHours}</span>
            <span className="h-3 w-px bg-slate-800" />
            <span className="text-slate-300">Facility: {siteConfig.facilitySize}</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div
        className={`transition-all duration-200 ${
          scrolled
            ? "border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md"
            : "border-b border-slate-200/60 bg-white/90 backdrop-blur-md"
        }`}
      >
        <div className="rainbow-bar h-1 w-full" />
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" aria-label="Rainbow Coating Home" className="shrink-0">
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
                    <div className="border-b border-slate-100 bg-slate-50 px-5 py-3 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Powder Coating Solutions
                        </p>
                      </div>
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
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 text-cyan-600" />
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
          <div className="flex items-center gap-2.5">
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
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-100 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-slate-200 bg-white shadow-xl lg:hidden"
          >
            <div className="max-h-[80vh] overflow-y-auto px-4 py-4 space-y-2">
              <Link
                href="/"
                className={`block rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  isActive("/") ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={`block rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  isActive("/about")
                    ? "bg-slate-900 text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                About Us
              </Link>

              <div className="rounded-xl border border-slate-100 bg-slate-50/70">
                <button
                  type="button"
                  onClick={() => setMobileServicesExpanded((v) => !v)}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-sm font-semibold text-slate-800"
                >
                  <span>Services ({servicesData.length})</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileServicesExpanded && (
                  <div className="space-y-1 border-t border-slate-200/70 px-3 py-2">
                    <Link
                      href="/services"
                      className="block rounded-lg px-3 py-1.5 text-xs font-bold text-cyan-700 hover:bg-cyan-50"
                    >
                      View All Powder Coating Services →
                    </Link>
                    {servicesData.map((s) => (
                      <Link
                        key={s.slug}
                        href={s.href ?? `/services/${s.slug}`}
                        className="block rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-white hover:text-slate-950"
                      >
                        {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/7-tank-process"
                className={`block rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  isActive("/7-tank-process")
                    ? "bg-slate-900 text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                7-Tank Phosphating Process
              </Link>
              <Link
                href="/contact"
                className={`block rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  isActive("/contact")
                    ? "bg-slate-900 text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                Contact Us
              </Link>

              <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openQuoteModal();
                  }}
                  className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white"
                >
                  Get Started / Request Quote
                </button>
                <div className="flex items-center justify-between px-1 pt-1 text-xs text-slate-500">
                  <a href={siteConfig.phoneHref} className="inline-flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5 text-cyan-600" />
                    {siteConfig.phone}
                  </a>
                  <a href={siteConfig.emailHref} className="inline-flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5 text-amber-600" />
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
