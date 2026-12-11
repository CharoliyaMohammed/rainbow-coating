"use client";

import React, { useEffect, useRef, useState } from "react";
import { ImageIcon } from "lucide-react";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  eager?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = "h-full w-full object-cover",
  containerClassName = "relative h-full w-full overflow-hidden bg-slate-900",
  eager = false,
}: SmartImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div className={containerClassName}>
      {/* Animated Shimmer Skeleton */}
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800"
        />
      )}

      {errored ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-900 p-4 text-center text-slate-400">
          <ImageIcon className="h-7 w-7 opacity-60" />
          <span className="text-xs font-medium">{alt}</span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`${className} transition-opacity duration-300 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
