import type { CSSProperties } from "react";

type BrandLogoProps = {
  size?: number | string;
  className?: string;
  showWordmark?: boolean;
  decorative?: boolean;
  "aria-label"?: string;
};

export function BrandLogo({
  size = 32,
  className,
  showWordmark = false,
  decorative,
  "aria-label": ariaLabel = "Логотип Lexora",
}: BrandLogoProps) {
  const isDecorative = decorative ?? showWordmark;
  const logoSize = { width: size, height: size } satisfies CSSProperties;

  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 ${className ?? ""}`}>
      <svg
        viewBox="0 0 64 64"
        style={logoSize}
        className="block shrink-0"
        role={isDecorative ? undefined : "img"}
        aria-hidden={isDecorative ? true : undefined}
        aria-label={isDecorative ? undefined : ariaLabel}
        focusable="false"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="64" height="64" rx="14" fill="var(--brand-navy, #07132f)" />
        <g transform="rotate(-8 29 34)">
          <rect x="11" y="16" width="35" height="36" rx="5" fill="var(--brand-green, #10b981)" />
        </g>
        <g transform="rotate(7 35 31)">
          <rect x="18" y="12" width="35" height="37" rx="5" fill="var(--brand-teal, #2dd4bf)" />
        </g>
        <g transform="rotate(-4 34 33)">
          <rect
            x="17"
            y="13"
            width="34"
            height="39"
            rx="5"
            fill="white"
            stroke="var(--brand-navy, #07132f)"
            strokeOpacity="0.14"
          />
          <path d="M25 21H31V39H42V45H25Z" fill="var(--brand-navy, #07132f)" />
          <path
            d="M43 18.5 44.6 22.4 48.5 24 44.6 25.6 43 29.5 41.4 25.6 37.5 24 41.4 22.4Z"
            fill="var(--brand-teal, #2dd4bf)"
          />
        </g>
      </svg>
      {showWordmark && <span>Lexora</span>}
    </span>
  );
}
