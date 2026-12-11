"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Eye } from "lucide-react";
import { ServiceItem } from "@/data/services";
import { SmartImage } from "./SmartImage";
import { Tooltip } from "./Tooltip";

interface ServiceCardProps {
  service: ServiceItem;
  onQuickView?: (service: ServiceItem) => void;
}

export function ServiceCard({ service, onQuickView }: ServiceCardProps) {
  const targetHref = service.href ?? `/services/${service.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
        <SmartImage
          src={service.image}
          alt={service.title}
          eager
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-slate-950/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-300 backdrop-blur-md ring-1 ring-white/15">
          {service.category}
        </span>
        {onQuickView && (
          <div className="absolute right-3.5 top-3.5">
            <Tooltip content="Preview specs & features" position="bottom">
              <button
                type="button"
                onClick={() => onQuickView(service)}
                aria-label={`Quick view ${service.title}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-900 opacity-100 shadow-md backdrop-blur transition sm:opacity-0 sm:group-hover:opacity-100 hover:bg-white"
              >
                <Eye className="h-3.5 w-3.5 text-cyan-600" />
                <span>Quick View</span>
              </button>
            </Tooltip>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-700">
          {service.subtitle}
        </p>
        <h3 className="mt-1 text-lg font-bold text-slate-900 group-hover:text-cyan-700 transition-colors">
          <Link href={targetHref}>{service.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {service.summary}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 mt-5">
          <Link
            href={targetHref}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 transition hover:text-cyan-700"
          >
            <span>Explore Details</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(service)}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              Specs
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
