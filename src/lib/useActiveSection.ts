import { useEffect, useState } from "react";

/**
 * Returns the id of the section under the middle of the screen. `ids` must be
 * in page order. Positions are measured on resize, not on scroll.
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState("");
  useEffect(() => {
    let tops: number[] = [];
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.scrollY + window.innerHeight * 0.45;
      const index = tops.findLastIndex((top) => top <= line);
      setActive(ids[index] ?? "");
    };
    const measure = () => {
      tops = ids.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
      });
      update();
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [ids]);
  return active;
}
