"use client";

import { useState } from "react";
import { Laptop, Smartphone } from "lucide-react";

/**
 * Shows a product photo from /public, or a flat placeholder if it is missing.
 */
const ProductImage = ({
  src,
  alt,
  kind = "pos",
  className = "",
}: {
  src?: string;
  alt: string;
  kind?: "pos" | "laptop";
  className?: string;
}) => {
  const [failed, setFailed] = useState(!src);

  // An error that fires before hydration is missed by onError, so check on mount.
  const checkLoaded = (img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  };

  if (failed) {
    const Icon = kind === "laptop" ? Laptop : Smartphone;
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-well text-ink-60 ${className}`}
      >
        <Icon size={40} strokeWidth={1.6} aria-hidden="true" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={checkLoaded}
      src={src && encodeURI(src)}
      alt={alt}
      onError={() => setFailed(true)}
      className={`object-contain mix-blend-multiply ${className}`}
    />
  );
};

export default ProductImage;
