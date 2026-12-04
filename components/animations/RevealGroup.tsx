"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/animations";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  targets: string;
  trigger?: "scroll" | "mount";
  stagger?: number;
  distance?: number;
  scaleImages?: boolean;
  scaleTargets?: string;
}

export function RevealGroup({
  children,
  className = "",
  targets,
  trigger = "scroll",
  stagger = 0.12,
  distance = 20,
  scaleImages = false,
  scaleTargets,
}: RevealGroupProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = gsap.utils.toArray<HTMLElement>(targets, root);
    if (!elements.length) return;

    const timeline = gsap.timeline({
      defaults: { ease: "power3.out" },
      ...(trigger === "scroll" ? {
        scrollTrigger: { trigger: root, start: "top 85%", once: true, toggleActions: "play none none none" },
      } : {}),
    });
    timeline.fromTo(elements, { autoAlpha: 0, y: distance }, {
      autoAlpha: 1,
      y: 0,
      duration: 0.8,
      stagger,
      clearProps: "opacity,visibility,transform",
    });

    if (scaleTargets) {
      const scaled = gsap.utils.toArray<HTMLElement>(scaleTargets, root);
      if (scaled.length) timeline.fromTo(scaled, { scale: 0.94 }, { scale: 1, duration: 0.65, ease: "power2.out", clearProps: "transform" }, 0.35);
    }

    if (scaleImages) {
      const images = elements.flatMap((element) => Array.from(element.querySelectorAll<HTMLElement>(".wf-explore-image img")));
      if (images.length) {
        timeline.fromTo(images, { scale: 1.06 }, { scale: 1, duration: 1.1, ease: "power2.out", stagger: 0.08 }, 0);
      }
      const content = elements.flatMap((element) => Array.from(element.querySelectorAll<HTMLElement>(".wf-explore-content > *")));
      if (content.length) {
        timeline.fromTo(content, { autoAlpha: 0, y: 12 }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          clearProps: "opacity,visibility,transform",
        }, 0.28);
      }
    }
  }, { scope: ref, dependencies: [targets, trigger, stagger, distance, scaleImages], revertOnUpdate: true });

  return <div ref={ref} className={className}>{children}</div>;
}
