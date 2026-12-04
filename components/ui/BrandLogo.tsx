import Link from "next/link";

interface BrandLogoProps { inverse?: boolean; className?: string }

export function BrandLogo({ inverse = false, className = "" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Nashik Wine Tours home"
      className={`wf-brand-logo ${inverse ? "wf-brand-logo-inverse" : ""} ${className}`}
    >
      <span className="wf-brand-logo-frame">
        <img src="/nashik-wine-tours-logo.png" alt="" className="wf-brand-logo-image" />
        <span className="wf-brand-logo-trademark" aria-hidden="true">TM</span>
      </span>
      <span className="wf-brand-logo-enterprise">NASHIK WINE TOURS</span>
    </Link>
  );
}
