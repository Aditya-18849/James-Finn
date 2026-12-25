"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { scrollToSection } from "@/components/providers/SmoothScroll";
import { contact } from "@/config/site";
import { whatsappUrl } from "@/lib/enquiry";
import { track } from "@/lib/track";

export function SectionAnchor({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  const onHome = usePathname() === "/";
  return (
    <a
      href={id === "home" ? "/" : onHome ? `#${id}` : `/#${id}`}
      onClick={(e) => {
        if (!onHome || e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        scrollToSection(id);
      }}
      className="inline-flex min-h-11 min-w-11 items-center text-muted transition-colors hover:text-ink"
    >
      {children}
    </a>
  );
}

export function FooterWhatsApp() {
  return (
    <a
      href={whatsappUrl("Hi James, I'd like to ask about coaching.")}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_enquiry", { source: "footer" })}
      className="inline-flex min-h-11 items-center gap-2.5 text-muted transition-colors hover:text-ink"
    >
      <MessageCircle aria-hidden strokeWidth={1.75} className="size-4.5" />
      <span>
        {contact.whatsapp.display}
        {contact.whatsapp.confirmed ? null : (
          <span className="block text-xs">Awaiting confirmation</span>
        )}
      </span>
    </a>
  );
}
