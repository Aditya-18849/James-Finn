"use client";

import Lenis from "lenis";
import { useEffect } from "react";

let lenis: Lenis | null = null;

/** Scrolls to a section, updates the address and moves keyboard focus. */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const focus = () => target.focus({ preventScroll: true });
  history.replaceState(null, "", id === "home" ? "/" : `#${id}`);
  if (lenis) {
    lenis.start();
    lenis.scrollTo(id === "home" ? 0 : target, {
      duration: 1.5,
      onComplete: focus,
    });
  } else {
    if (id === "home") window.scrollTo({ top: 0 });
    else target.scrollIntoView();
    focus();
  }
}

export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(y, { duration: 0.8 });
  else window.scrollTo({ top: y });
}

/** Stops the page moving behind a menu or dialog. */
export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  } else {
    document.documentElement.style.overflow = locked ? "hidden" : "";
  }
}

export function SmoothScroll() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const start = () => {
      lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
      const tick = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
    };
    const sync = () => {
      stop();
      if (!mq.matches) start();
    };
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop();
    };
  }, []);
  return null;
}
