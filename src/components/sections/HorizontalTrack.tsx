"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionStyle,
} from "motion/react";
import {
  Children,
  useRef,
  type CSSProperties,
  type FocusEvent,
  type ReactNode,
} from "react";
import { scrollToY } from "@/components/providers/SmoothScroll";

/** Panel sizes in vw, so the section height is known before any script runs. */
const INTRO = 44;
const CARD = 52;
const OUTRO = 50;
const GAP = 6;
const EDGE = 5;

/**
 * On wide screens the section pins and vertical scroll moves the gallery
 * sideways. On phones it is a normal column. On short screens, or with
 * reduced motion, it is a two-column grid.
 */
export function HorizontalTrack({
  intro,
  cards,
  outro,
}: {
  intro: ReactNode;
  cards: ReactNode;
  outro: ReactNode;
}) {
  const section = useRef<HTMLElement>(null);
  const pressing = useRef(false);
  const count = Children.count(cards);
  const width =
    EDGE * 2 + INTRO + OUTRO + count * CARD + (count + 1) * GAP;
  const travel = width - 100;

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, (p) => `${-p * travel}vw`);

  /** Tabbing to something off screen scrolls the page until it is visible. */
  const onFocus = (e: FocusEvent<HTMLElement>) => {
    const el = section.current;
    // A press also moves focus. Only keyboard focus should move the page.
    if (pressing.current) return;
    if (!el || el.offsetHeight < window.innerHeight * 1.6) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    if (!e.target.matches(":focus-visible")) return;
    const panel = e.target.closest<HTMLElement>("[data-panel]");
    if (!panel) return;
    const box = panel.getBoundingClientRect();
    if (box.left >= 0 && box.right <= window.innerWidth) return;
    const vw = window.innerWidth / 100;
    const centre = panel.offsetLeft + panel.offsetWidth / 2;
    const shift = Math.min(
      travel * vw,
      Math.max(0, centre - window.innerWidth / 2),
    );
    const run = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollToY(top + (shift / (travel * vw)) * run);
  };

  return (
    <section
      ref={section}
      id="transformations"
      data-stage="transformations"
      tabIndex={-1}
      onFocus={onFocus}
      onPointerDownCapture={() => {
        pressing.current = true;
      }}
      onPointerUpCapture={() => {
        pressing.current = false;
      }}
      onPointerCancelCapture={() => {
        pressing.current = false;
      }}
      style={{ "--run": `${travel}vw` } as CSSProperties}
      className="relative outline-none pin:h-[calc(100svh+var(--run))]"
    >
      <div className="overflow-x-clip pin:sticky pin:top-0 pin:flex pin:h-svh pin:items-center pin:pt-(--header)">
        <motion.div
          style={
            {
              x,
              "--intro": `${INTRO}vw`,
              "--card": `${CARD}vw`,
              "--outro": `${OUTRO}vw`,
              "--gap": `${GAP}vw`,
              "--edge": `${EDGE}vw`,
            } as MotionStyle
          }
          className="max-md:px-gutter max-md:transform-none! max-md:py-24 flat:transform-none! flat:grid flat:grid-cols-2 flat:gap-x-10 flat:gap-y-16 flat:px-(--edge) flat:py-28 pin:flex pin:w-max pin:items-center pin:gap-(--gap) pin:px-(--edge)"
        >
          <div data-panel className="flat:col-span-2 pin:w-(--intro)">
            {intro}
          </div>
          {Children.map(cards, (card) => (
            <div
              data-panel
              className="max-md:mb-16 pin:w-(--card)"
            >
              {card}
            </div>
          ))}
          <div data-panel className="flat:col-span-2 pin:w-(--outro)">
            {outro}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
