"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/animations";

gsap.registerPlugin(useGSAP);

export function HeroVilla() {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lines = Array.from(svg.querySelectorAll<SVGPathElement>("path"));
    const lengths = lines.map((line) => line.getTotalLength());
    lines.forEach((line, index) => {
      gsap.set(line, { strokeDasharray: lengths[index], strokeDashoffset: lengths[index] });
    });
    gsap.fromTo(svg, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" });
    gsap.to(lines, { strokeDashoffset: 0, duration: 1.35, stagger: 0.045, delay: 0.1, ease: "power2.out" });
  }, { scope: ref });

  return (
    <svg ref={ref} className="wf-hero-villa max-md:!absolute max-md:!inset-x-0 max-md:!bottom-2 max-md:mx-auto max-md:!w-64 max-md:!opacity-20 md:!w-72 lg:!w-[26rem] !h-auto" viewBox="0 0 320 170" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.15">
        {/* Horizon & rolling vineyard hills */}
        <path d="M6 150C54 136 104 138 160 148C216 158 266 140 314 150" />
        <path d="M24 156C82 146 138 148 196 156C242 162 278 152 302 156" />

        {/* Central estate tower */}
        <path d="M138 30L160 18L182 30" />
        <path d="M142 30V72H178V30" />
        <path d="M153 42C153 38 156 35 160 35C164 35 167 38 167 42V56H153V42Z" />

        {/* Main villa facade & pitched roof */}
        <path d="M84 72L160 44L236 72" />
        <path d="M92 72V148H228V72" />
        <path d="M92 96H228" />

        {/* Three grand arched loggia bays */}
        <path d="M106 148V114C106 106 112 100 120 100C128 100 134 106 134 114V148" />
        <path d="M146 148V114C146 106 152 100 160 100C168 100 174 106 174 114V148" />
        <path d="M186 148V114C186 106 192 100 200 100C208 100 214 106 214 114V148" />

        {/* Upper arched windows */}
        <path d="M114 78H126V90H114Z" />
        <path d="M154 78H166V90H154Z" />
        <path d="M194 78H206V90H194Z" />

        {/* Left & right terrace wings */}
        <path d="M54 96H92V148H54V96Z" />
        <path d="M50 96H94" />
        <path d="M66 112H80V130H66Z" />

        <path d="M228 96H266V148H228V96Z" />
        <path d="M226 96H270" />
        <path d="M240 112H254V130H240Z" />

        {/* Cypress trees */}
        <path d="M16 148C15 124 18 102 21 102C24 102 27 124 26 148" />
        <path d="M32 148C30 116 34 86 38 86C42 86 46 116 44 148" />
        <path d="M48 148C47 128 49 112 51.5 112C54 112 56 128 55 148" />
        <path d="M278 148C276 116 280 86 284 86C288 86 292 116 290 148" />
        <path d="M296 148C295 126 298 106 301 106C304 106 307 126 306 148" />
      </g>
    </svg>
  );
}

export function HeroTreesLeft() {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lines = Array.from(svg.querySelectorAll<SVGPathElement>("path"));
    const lengths = lines.map((line) => line.getTotalLength());
    lines.forEach((line, index) => {
      gsap.set(line, { strokeDasharray: lengths[index], strokeDashoffset: lengths[index] });
    });
    gsap.fromTo(svg, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" });
    gsap.to(lines, { strokeDashoffset: 0, duration: 1.35, stagger: 0.06, delay: 0.15, ease: "power2.out" });
  }, { scope: ref });

  return (
    <svg
      ref={ref}
      className="pointer-events-none absolute bottom-3 left-4 z-0 hidden h-auto w-48 text-[#c69a3a]/40 md:block lg:left-8 lg:w-64"
      viewBox="0 0 220 140"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.15">
        {/* Rolling vineyard hills */}
        <path d="M6 126C48 112 96 114 144 124C174 130 198 122 214 126" />
        <path d="M16 134C64 124 114 126 168 134" />
        {/* Cypress & vineyard trees */}
        <path d="M26 124C24 94 28 66 32 66C36 66 40 94 38 124" />
        <path d="M48 124C46 82 51 44 56 44C61 44 66 82 64 124" />
        <path d="M76 124C74 96 78 70 82 70C86 70 90 96 88 124" />
        <path d="M102 124C101 104 104 86 107 86C110 86 113 104 112 124" />
        <path d="M126 124C125 108 128 94 131 94C134 94 137 108 136 124" />
      </g>
    </svg>
  );
}
