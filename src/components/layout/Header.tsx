"use client";

import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { lockScroll, scrollToSection } from "@/components/providers/SmoothScroll";
import { CtaLink } from "@/components/ui/Cta";
import { InstagramGlyph } from "@/components/ui/InstagramGlyph";
import { contact, navigation, site } from "@/config/site";
import { track } from "@/lib/track";
import { useActiveSection } from "@/lib/useActiveSection";
import { sectionIds } from "./sections";

export function Header() {
  const onHome = usePathname() === "/";
  const active = useActiveSection(sectionIds);
  const [solid, setSolid] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hrefFor = (id: string) =>
    onHome ? (id === "home" ? "/" : `#${id}`) : id === "home" ? "/" : `/#${id}`;

  const go = (e: React.MouseEvent, id: string) => {
    if (!onHome || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    menu.current?.close();
    scrollToSection(id);
  };

  const openMenu = () => {
    menu.current?.showModal();
    lockScroll(true);
  };

  return (
    <header
      data-solid={solid || !onHome}
      className="fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 [--focus:#fff] data-[solid=true]:bg-paper data-[solid=true]:text-ink data-[solid=true]:[--focus:var(--color-ink)] group/head"
    >
      <div className="px-gutter flex h-(--header) items-center justify-between gap-6">
        <Link
          href="/"
          onClick={(e) => go(e, "home")}
          className="flex min-h-11 flex-col justify-center gap-1 leading-none"
        >
          <span className="font-display text-[1.35rem] leading-none font-bold tracking-tight">
            {site.name}
          </span>
          <span className="text-xs leading-none text-white/90 group-data-[solid=true]/head:text-muted">
            {site.wordmarkSub}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {navigation.map(({ label, id }) => {
              const current = onHome && active === id;
              return (
                <li key={id}>
                  <a
                    href={hrefFor(id)}
                    onClick={(e) => go(e, id)}
                    aria-current={current ? "true" : undefined}
                    className="relative block px-4 py-3 text-[0.94rem] transition-opacity duration-300 hover:opacity-100"
                  >
                    {label}
                    {current ? (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        className="absolute inset-x-4 bottom-1.5 h-0.5 rounded-full bg-current"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={onHome ? "#contact" : "/#contact"}
            onClick={(e) => {
              track("consultation_cta_click", { source: "header" });
              go(e, "contact");
            }}
            className="hidden h-11 items-center rounded-full bg-white px-5 font-semibold text-ink transition-colors duration-300 group-data-[solid=true]/head:bg-ink group-data-[solid=true]/head:text-white hover:bg-mist group-data-[solid=true]/head:hover:bg-teal min-[350px]:flex"
          >
            Start here
          </a>
          <button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            className="-mr-2 grid size-11 cursor-pointer place-items-center lg:hidden"
          >
            <Menu aria-hidden strokeWidth={1.5} className="size-7" />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClose={() => lockScroll(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none -translate-y-6 overflow-y-auto bg-paper text-ink opacity-0 [--focus:var(--color-ink)] transition-[opacity,translate,display,overlay] transition-discrete duration-500 ease-lift open:translate-y-0 open:opacity-100 starting:open:-translate-y-6 starting:open:opacity-0"
      >
        <div className="px-gutter flex min-h-full flex-col">
          <div className="flex h-(--header) shrink-0 items-center justify-between">
            <span className="font-display text-[1.35rem] leading-none font-bold tracking-tight">
              {site.name}
            </span>
            <button
              type="button"
              onClick={() => menu.current?.close()}
              aria-label="Close menu"
              className="-mr-2 grid size-11 cursor-pointer place-items-center"
            >
              <X aria-hidden strokeWidth={1.5} className="size-7" />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex grow items-center py-6">
            <ul className="w-full">
              {navigation.map(({ label, id }) => (
                <li key={id}>
                  <a
                    href={hrefFor(id)}
                    onClick={(e) => go(e, id)}
                    className="display block py-2 text-[clamp(2.1rem,9.5vw,4rem)] text-ink active:text-teal"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex shrink-0 flex-col gap-5 pb-8">
            {onHome ? (
              <CtaLink
                to="contact"
                event="consultation_cta_click"
                source="menu"
                onClick={() => menu.current?.close()}
                className="w-full justify-between"
              >
                Start your transformation
              </CtaLink>
            ) : null}
            <a
              href={contact.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("instagram_enquiry", { source: "menu" })}
              className="flex min-h-11 items-center gap-3 text-muted"
            >
              <InstagramGlyph className="size-5" />
              {contact.instagram.handle}
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
