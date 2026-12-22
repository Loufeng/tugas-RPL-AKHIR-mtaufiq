import React from "react";

interface BrandLogoProps {
  subtitle?: string;
}

/**
 * Emblem resmi SPPG Tapos Depok bertema mangkuk gizi dan tunas daun.
 */
export function BrandLogo({ subtitle = "Layanan Pemenuhan Gizi" }: BrandLogoProps) {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="#14532D" />
        <path
          d="M9.5 19.5C9.5 24.1944 13.3056 28 18 28C22.6944 28 26.5 24.1944 26.5 19.5H9.5Z"
          fill="#FAF8F4"
        />
        <path
          d="M18 8.5C15.2 10.9 14.9 14.2 18 16.8C21.1 14.2 20.8 10.9 18 8.5Z"
          fill="#F59E0B"
        />
      </svg>
      <div className="min-w-0">
        <div className="font-bold text-sm text-[#0F172A] leading-tight truncate">
          SPPG Tapos Depok
        </div>
        <div className="text-xs text-[#475569] leading-tight truncate">
          {subtitle}
        </div>
      </div>
    </div>
  );
}
