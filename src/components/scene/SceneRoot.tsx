"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Component,
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Quality } from "./Scene";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

type Mode = Quality | "off";

let cachedMode: Mode | undefined;

/** Picks how much 3D this device should get. `?3d=off|low|high` overrides it. */
function detectMode(): Mode {
  const forced = new URLSearchParams(window.location.search).get("3d");
  if (forced === "off" || forced === "low" || forced === "high") return forced;
  try {
    const probe = document.createElement("canvas").getContext("webgl2");
    if (!probe) return "off";
    probe.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    return "off";
  }
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return "off";
  const touch = window.matchMedia("(pointer: coarse)").matches;
  const modest =
    (nav.deviceMemory ?? 8) <= 4 || (nav.hardwareConcurrency ?? 8) <= 4;
  return touch || modest || window.innerWidth < 768 ? "low" : "high";
}

/** If WebGL fails to start, the page carries on with the still render. */
class SceneBoundary extends Component<{
  onError: () => void;
  children: ReactNode;
}> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const pageLoaded = () =>
  document.readyState === "complete"
    ? Promise.resolve()
    : new Promise((done) =>
        window.addEventListener("load", done, { once: true }),
      );

/**
 * Returns the display font once it is time to start the 3D. The headline and
 * buttons come first, so the scene waits for the page to load. The font is
 * needed because the plate lettering is drawn with it.
 */
function useSceneFont(enabled: boolean) {
  const [family, setFamily] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let live = true;
    const name =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-bebas")
        .trim() || "sans-serif";
    (async () => {
      await pageLoaded();
      await document.fonts.load(`64px ${name}`).catch(() => undefined);
      if (live) setFamily(name);
    })();
    return () => {
      live = false;
    };
  }, [enabled]);
  return family;
}

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(motionQuery);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getMode(): Mode {
  if (window.matchMedia(motionQuery).matches) return "off";
  return (cachedMode ??= detectMode());
}

const getServerMode = () => null;

/**
 * One fixed canvas behind the whole page. Visitors without WebGL, with
 * reduced motion on, or on data saver get a still render in the hero instead.
 */
export function SceneRoot() {
  const mode = useSyncExternalStore<Mode | null>(
    subscribe,
    getMode,
    getServerMode,
  );
  const [ready, setReady] = useState(false);
  const [lost, setLost] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onLost = useCallback(() => setLost(true), []);
  const font = useSceneFont(mode === "low" || mode === "high");

  if (mode === null) return null;

  if (mode === "off" || lost) {
    return (
      <div
        aria-hidden
        data-scene="still"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-svh overflow-hidden"
      >
        <Image
          src="/stills/hero-wide.webp"
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className="hidden object-cover object-right md:block"
        />
        <Image
          src="/stills/hero-tall.webp"
          alt=""
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-top md:hidden"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black to-transparent" />
      </div>
    );
  }

  if (!font) return null;

  return (
    <div
      aria-hidden
      data-scene={mode}
      data-ready={ready}
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100"
    >
      <SceneBoundary onError={onLost}>
        <Scene quality={mode} font={font} onReady={onReady} onLost={onLost} />
      </SceneBoundary>
    </div>
  );
}
