"use client";

import { Fragment, useEffect, useRef } from "react";

const lines = [
  ["Build", "strength."],
  ["Become", "stronger."],
];

/** The metal highlight and a slight tilt follow the pointer. */
export function HeroHeadline() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (frame || window.scrollY > window.innerHeight) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        el.style.setProperty("--shine", `${20 + x * 60}%`);
        el.style.transform = `perspective(1400px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 5}deg)`;
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <h1
      ref={ref}
      className="display origin-bottom-left text-[min(24vw,15.5svh)] leading-[0.84] transition-transform duration-700 ease-lift md:text-[min(14.9vw,26svh)] md:whitespace-nowrap short:text-[min(11vw,20svh)]"
    >
      {lines.map((line, i) => (
        <Fragment key={line[0]}>
          <span className="block">
            {line.map((word, j) => (
              <Fragment key={word}>
                <span className="-mt-[0.06em] block overflow-hidden pt-[0.06em] md:inline-block md:align-bottom">
                  <span
                    className="rise metal-text block"
                    style={{ animationDelay: `${0.08 + i * 0.12 + j * 0.06}s` }}
                  >
                    {word}
                  </span>
                </span>{" "}
              </Fragment>
            ))}
          </span>{" "}
        </Fragment>
      ))}
    </h1>
  );
}
