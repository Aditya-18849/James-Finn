"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { scrollToSection } from "@/components/providers/SmoothScroll";
import { track, type ConversionEvent } from "@/lib/track";

/** Pulls the element slightly towards a mouse pointer. */
function useMagnet<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  return {
    ref,
    onPointerMove(e: PointerEvent) {
      const el = ref.current;
      if (!el || e.pointerType !== "mouse") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const box = el.getBoundingClientRect();
      const x = (e.clientX - box.left - box.width / 2) * 0.16;
      const y = (e.clientY - box.top - box.height / 2) * 0.28;
      el.style.translate = `${x}px ${y}px`;
    },
    onPointerLeave() {
      if (ref.current) ref.current.style.translate = "";
    },
  };
}

const base =
  "group/cta relative inline-flex min-h-14 cursor-pointer items-stretch overflow-hidden rounded-full font-semibold text-[1.05rem] leading-tight transition-[translate,background-color,color] duration-500 ease-lift select-none disabled:cursor-default disabled:opacity-60";

const looks = {
  solid: "bg-ink text-white hover:bg-teal",
  outline:
    "bg-card text-ink shadow-[inset_0_0_0_1.5px_var(--color-ink)] hover:bg-ink hover:text-white",
  /** For use on photographs and on the teal panels */
  light: "bg-white text-ink hover:bg-mist",
  glass:
    "bg-teal-deep/70 text-white shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.75)] hover:bg-white hover:text-ink",
};

type Look = keyof typeof looks;

function Inner({
  children,
  external,
}: {
  children: ReactNode;
  external?: boolean;
}) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <>
      <span className="flex items-center py-3 pl-6 text-left">
        {children}
      </span>
      <span className="flex items-center overflow-hidden pr-5 pl-4">
        <Icon
          aria-hidden
          strokeWidth={1.75}
          className="size-5 transition-transform duration-500 ease-lift group-hover/cta:translate-x-1"
        />
      </span>
    </>
  );
}

/** Link to a section of this page, or to an outside address. */
export function CtaLink({
  to,
  href,
  look = "solid",
  event,
  source,
  onClick,
  className = "",
  children,
}: {
  to?: string;
  href?: string;
  look?: Look;
  event?: ConversionEvent;
  source?: string;
  onClick?: () => void;
  className?: string;
  children: ReactNode;
}) {
  const magnet = useMagnet<HTMLAnchorElement>();
  return (
    <a
      {...magnet}
      href={to ? `#${to}` : href}
      {...(href ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${looks[look]} ${className}`}
      onClick={(e) => {
        if (event) track(event, { source });
        onClick?.();
        if (to && !e.metaKey && !e.ctrlKey) {
          e.preventDefault();
          scrollToSection(to);
        }
      }}
    >
      <Inner external={Boolean(href)}>{children}</Inner>
    </a>
  );
}

export function CtaButton({
  look = "solid",
  className = "",
  children,
  ...rest
}: { look?: Look } & React.ComponentProps<"button">) {
  const magnet = useMagnet<HTMLButtonElement>();
  return (
    <button
      type="button"
      {...rest}
      {...magnet}
      className={`${base} ${looks[look]} ${className}`}
    >
      <Inner>{children}</Inner>
    </button>
  );
}
