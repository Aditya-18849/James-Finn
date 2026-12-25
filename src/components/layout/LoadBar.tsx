"use client";

import { useEffect, useState } from "react";
import { scrollToSection } from "@/components/providers/SmoothScroll";
import { useActiveSection } from "@/lib/useActiveSection";
import { pageSections, sectionIds } from "./sections";

const widths = ["w-9", "w-9", "w-8", "w-7", "w-6", "w-5", "w-4"];

/** Side navigation: each section you reach loads another plate. */
export function LoadBar() {
  const active = useActiveSection(sectionIds);
  const [onPhoto, setOnPhoto] = useState(true);

  // The markers are white over the hero photo and dark everywhere else.
  useEffect(() => {
    const onScroll = () => setOnPhoto(window.scrollY < window.innerHeight / 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const index = sectionIds.findIndex((id) => id === active);

  return (
    <nav
      aria-label="Page sections"
      data-photo={onPhoto}
      className="group/bar fixed top-1/2 right-1 z-30 hidden -translate-y-1/2 xl:block"
    >
      <ul className="relative flex flex-col">
        {pageSections.map(({ id, label }, i) => (
          <li key={id}>
            <a
              href={id === "home" ? "/" : `#${id}`}
              aria-label={label}
              aria-current={id === active ? "true" : undefined}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey) return;
                e.preventDefault();
                scrollToSection(id);
              }}
              className="group grid h-7 w-12 place-items-center"
            >
              <span
                className={`h-1 rounded-full transition-[width,background-color] duration-700 ease-lift ${
                  i <= index
                    ? `${widths[i]} ${i === index ? "bg-teal group-data-[photo=true]/bar:bg-white" : "bg-ink/45"}`
                    : "w-3 bg-ink/45 group-hover:w-5 group-data-[photo=true]/bar:bg-white/70"
                }`}
              />
              <span className="pointer-events-none absolute right-full mr-1 rounded-full bg-ink px-2.5 py-1.5 text-xs leading-none font-medium whitespace-nowrap text-paper opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                {label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
