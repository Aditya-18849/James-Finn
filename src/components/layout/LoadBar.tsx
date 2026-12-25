"use client";

import { scrollToSection } from "@/components/providers/SmoothScroll";
import { useActiveSection } from "@/lib/useActiveSection";
import { pageSections, sectionIds } from "./sections";

const widths = ["w-9", "w-9", "w-8", "w-7", "w-6", "w-5", "w-4"];

/** Side navigation: each section you reach loads another plate. */
export function LoadBar() {
  const active = useActiveSection(sectionIds);
  const index = sectionIds.findIndex((id) => id === active);

  return (
    <nav
      aria-label="Page sections"
      className="fixed top-1/2 right-1 z-30 hidden -translate-y-1/2 xl:block"
    >
      <span
        aria-hidden
        className="absolute -inset-y-3 left-1/2 w-[3px] -translate-x-1/2 bg-steel"
      />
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
                className={`h-2.5 rounded-[2px] transition-[width,background-color] duration-700 ease-lift ${
                  i <= index
                    ? `${widths[i]} ${i === index ? "bg-white" : "bg-silver/70"}`
                    : "w-2 bg-steel group-hover:w-5"
                }`}
              />
              <span className="pointer-events-none absolute right-full mr-1 rounded-[2px] bg-white px-2.5 py-1.5 text-xs leading-none font-medium whitespace-nowrap text-black opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                {label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
