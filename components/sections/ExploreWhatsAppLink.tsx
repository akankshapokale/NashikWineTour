"use client";

import type { MouseEvent, ReactNode } from "react";
import { whatsappNumber } from "@/lib/contact";

interface ExploreWhatsAppLinkProps {
  message: string;
  className: string;
  children: ReactNode;
}

export function ExploreWhatsAppLink({ message, className, children }: ExploreWhatsAppLinkProps) {
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  function openWhatsApp(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" onClick={openWhatsApp}>
      {children}
    </a>
  );
}
