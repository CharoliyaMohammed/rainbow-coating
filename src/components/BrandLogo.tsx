import React from "react";

interface BrandLogoProps {
  className?: string;
  showSubtext?: boolean;
  darkText?: boolean;
}

export function BrandLogo({
  className = "",
  showSubtext = true,
  darkText = false,
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 p-1.5 shadow-lg ring-1 ring-white/15">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="rainbowSpectrum" x1="4" y1="36" x2="36" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="33%" stopColor="#3B82F6" />
              <stop offset="66%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#F43F5E" />
            </linearGradient>
          </defs>
          <path
            d="M8 28C8 17.5066 16.5066 9 27 9H32"
            stroke="url(#rainbowSpectrum)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M14 29C14 21.8203 19.8203 16 27 16H32"
            stroke="#38BDF8"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M20 30C20 26.134 23.134 23 27 23H32"
            stroke="#F59E0B"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="32" cy="30" r="2.5" fill="#F43F5E" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`text-lg font-extrabold tracking-tight sm:text-xl ${
            darkText ? "text-slate-900" : "text-white"
          }`}
        >
          Rainbow{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-amber-400 to-rose-400 bg-clip-text text-transparent">
            Coating
          </span>
        </span>
        {showSubtext && (
          <span
            className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] ${
              darkText ? "text-slate-500" : "text-slate-400"
            }`}
          >
            Powder Coating Experts
          </span>
        )}
      </div>
    </div>
  );
}
