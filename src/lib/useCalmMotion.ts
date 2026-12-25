import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

/**
 * True when the visitor prefers reduced motion. Unlike Motion's own hook, the
 * first client render matches the server, so React can hydrate cleanly.
 */
export function useCalmMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
