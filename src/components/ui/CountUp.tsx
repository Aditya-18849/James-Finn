"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { useCalmMotion } from "@/lib/useCalmMotion";

/** Counts up once when seen. The real figure is always in the HTML. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.8 });
  const reduced = useCalmMotion();
  useEffect(() => {
    const el = ref.current;
    if (!seen || reduced || !el) return;
    const controls = animate(0, to, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
    });
    return () => {
      controls.stop();
      el.textContent = String(to);
    };
  }, [seen, reduced, to]);
  return <span ref={ref}>{to}</span>;
}
