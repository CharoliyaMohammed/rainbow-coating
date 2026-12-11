"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { ServiceCategory, ServiceItem, servicesData } from "@/data/services";
import { ServiceCard } from "./ServiceCard";
import { ServiceQuickViewModal } from "./ServiceQuickViewModal";
import { RalShadeExplorer } from "./RalShadeExplorer";
import { useQuoteModal } from "./QuoteContext";
import { SmartImage } from "./SmartImage";
import { Tooltip } from "./Tooltip";

const HERO_SLIDES = [
  {
    eyebrow: `Welcome To ${siteConfig.name}`,
    title: siteConfig.tagline,
    subtitle: siteConfig.heroSubheadline,
    image: "/images/services/hero-1.jpeg",
  },
  {
    eyebrow: "Precision Surface Engineering",
    title: siteConfig.secondaryHeroHeadline,
    subtitle: siteConfig.secondaryHeroSubheadline,
    image: "/images/services/hero-2.jpeg",
  },
];

const CATEGORIES: ("All" | ServiceCategory)[] = [
  "All",
  "Architectural",
  "Industrial & Metal",
  "Specialty Finishes",
  "Brand Certified",
  "Pre-Treatment",
];

export function HomeClient() {
  const { openQuoteModal } = useQuoteModal();
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState<"All" | ServiceCategory>("All");
  const [quickViewService, setQuickViewService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const filteredServices =
    activeCategory === "All"
      ? servicesData
      : servicesData.filter((s) => s.category === activeCategory);

  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="relative flex min-h-[480px] items-center sm:min-h-[580px] lg:min-h-[640px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={slideIdx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <img
                src={currentSlide.image}
                alt={currentSlide.title}
                className="h-full w-full object-cover opacity-35"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/45" />
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 pt-12 sm:px-6 sm:py-16 lg:py-24">
            <div className="max-w-3xl">
              <motion.div
                key={`eyebrow-${slideIdx}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cyan-300 backdrop-blur-md"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>{currentSlide.eyebrow}</span>
              </motion.div>

              <motion.h1
                key={`title-${slideIdx}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                {currentSlide.title}
              </motion.h1>

              <motion.p
                key={`sub-${slideIdx}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                {currentSlide.subtitle}
              </motion.p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                >
                  <span>Explore 13 Services</span>
                </Link>
              </div>

              {/* Trust Metrics Strip */}
              <div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 sm:mt-12 sm:max-w-xl sm:gap-4 sm:pt-6">
                <div>
                  <p className="font-mono text-lg font-extrabold text-cyan-400 sm:text-2xl">
                    6,300+
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400 sm:text-xs">Sq. Ft. Facility</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-extrabold text-amber-400 sm:text-2xl">
                    13+
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400 sm:text-xs">Coating Services</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-extrabold text-rose-400 sm:text-2xl">
                    7-Tank
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400 sm:text-xs">Phosphating Line</p>
                </div>
              </div>
            </div>
          </div>

          {/* Slide Controls */}
          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 sm:bottom-6 sm:right-8">
            <Tooltip content="Previous slide" position="top">
              <button
                type="button"
                onClick={() =>
                  setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/60 text-white backdrop-blur transition hover:bg-slate-900"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </Tooltip>
            <Tooltip content="Next slide" position="top">
              <button
                type="button"
                onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/60 text-white backdrop-blur transition hover:bg-slate-900"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </Tooltip>
          </div>
        </div>
      </section>

      {/* About & Why Choose Us Section */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-xl">
                <SmartImage
                  src="/images/services/about.jpg"
                  alt="Rainbow Coating industrial facility"
                  eager
                  containerClassName="relative aspect-[4/3] w-full overflow-hidden bg-slate-900"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-slate-950/85 p-4 text-white backdrop-blur-md ring-1 ring-white/15 sm:p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                    Our Vision
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">
                    {siteConfig.vision}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-800">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  About Us
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Precision Surface Finishing Built to Last
                </h2>
              </div>

              <p className="text-base leading-relaxed text-slate-600">
                {siteConfig.aboutParagraphs[0]}
              </p>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  Why Choose {siteConfig.name}
                </h3>
                <ul className="mt-4 space-y-3">
                  {siteConfig.whyChooseUs.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  <span>Discover More</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-50"
                >
                  <Phone className="h-4 w-4 text-cyan-600" />
                  <span>Call Us: {siteConfig.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="bg-industrial-grid border-y border-slate-200 bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Layers className="h-3.5 w-3.5" />
                Our Services
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Complete Powder Coating Solutions
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                From architectural extrusions and MS structures to wood-effect,
                anti-microbial, Akzo Nobel, and Jotun certified finishes.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-cyan-700 hover:text-cyan-800"
            >
              <span>View All 13 Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-7 flex flex-wrap gap-2 sm:mt-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:px-4 sm:py-2 sm:text-sm ${
                  activeCategory === cat
                    ? "bg-slate-900 text-white shadow-md"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                onQuickView={setQuickViewService}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive RAL Color Explorer */}
      <RalShadeExplorer />

      {/* 7-Tank Process CTA Banner */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-8 text-white shadow-2xl sm:p-12">
            <div className="rainbow-bar absolute left-0 top-0 h-1.5 w-full" />
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-3">
                <span className="inline-block rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Pre-Treatment Excellence
                </span>
                <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  7-Tank Phosphating &amp; Passivation Process
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Superior powder coating starts beneath the surface. Explore our
                  8-step degreasing, derusting, activation, phosphating, and
                  passivation line engineered for maximum corrosion resistance.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  href="/7-tank-process"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
                >
                  <span>Inspect 8-Step Line</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      <ServiceQuickViewModal
        service={quickViewService}
        onClose={() => setQuickViewService(null)}
      />
    </>
  );
}
