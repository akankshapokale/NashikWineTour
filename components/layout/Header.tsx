import Link from "next/link";
import { Img } from "@/components/ui/Img";

/** Minimal Nashik Wine Tours masthead; intentionally has no copied site navigation. */
export function Header() {
  return (
    <header className="wf-header wf-nashik-header">
      <Link href="/" aria-label="Nashik Wine Tours home" className="wf-nashik-header-logo">
        <Img
          src="/nashik-wine-tours-logo.png"
          alt="Nashik Wine Tours"
          fill
          preload
          sizes="4rem"
          unoptimized
          className="wf-brand-logo-image"
        />
      </Link>
      <nav className="wf-nashik-nav" aria-label="Main navigation">
        <Link href="/" className="wf-nashik-nav-link" aria-current="page">Home</Link>
        <a href="#contact" className="wf-nashik-nav-link">Contact Us</a>
      </nav>
    </header>
  );
}
