"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations";
import { Img } from "@/components/ui/Img";

/** Minimal Nashik Wine Tours masthead; intentionally has no copied site navigation. */
export function Header() {
  const headerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const header = headerRef.current;
    if (!header || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const brand = header.querySelector(".wf-nashik-brand");
    const links = header.querySelectorAll(".wf-nashik-nav-link");
    const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
    if (brand) intro.fromTo(brand, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.7 });
    if (links.length) intro.fromTo(links, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.1 }, "-=0.35");
  }, { scope: headerRef });

  return (
    <header ref={headerRef} className="wf-header wf-nashik-header">
      <Link href="/" aria-label="Nashik Wine Tours home" className="wf-nashik-brand">
        <span className="wf-nashik-header-logo">
          <Img
            src="/nashik-wine-tours-logo.png"
            alt="Winefriend™"
            fill
            preload
            sizes="4rem"
            unoptimized
            className="wf-brand-logo-image"
          />
          <span className="wf-nashik-logo-trademark" aria-hidden="true">TM</span>
        </span>
        <span className="wf-nashik-brand-name">NASHIK WINE TOURS</span>
      </Link>
      <nav className="wf-nashik-nav" aria-label="Main navigation">
        <Link href="/" className="wf-nashik-nav-link" aria-current="page">Home</Link>
        <a href="#contact" className="wf-nashik-nav-link">Contact Us</a>
      </nav>
    </header>
  );
}
