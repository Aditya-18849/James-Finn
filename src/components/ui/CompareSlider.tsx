"use client";

import { animate, useInView } from "motion/react";
import { MoveHorizontal } from "lucide-react";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { useCalmMotion } from "@/lib/useCalmMotion";

export type CompareImage = { src: string; alt: string };

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/** Drag, tap or use the arrow keys to compare two images. */
export function CompareSlider({
  before,
  after,
  beforeLabel,
  afterLabel,
  name,
  sizes,
  className = "",
  intro = true,
}: {
  before: CompareImage;
  after: CompareImage;
  beforeLabel: string;
  afterLabel: string;
  /** Spoken name of the slider */
  name: string;
  sizes: string;
  className?: string;
  /** Sweep into place the first time it is seen */
  intro?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(intro ? 88 : 50);
  const [dragging, setDragging] = useState(false);
  const touched = useRef(false);
  /** Where a finger landed, until it is clear it means to drag sideways. */
  const pressed = useRef<{ x: number; y: number } | null>(null);
  const seen = useInView(box, { once: true, amount: 0.55 });
  const reduced = useCalmMotion();

  useEffect(() => {
    if (!intro || !seen || touched.current) return;
    const controls = animate(88, 50, {
      duration: reduced ? 0 : 1.3,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (touched.current) controls.stop();
        else setPosition(v);
      },
    });
    return () => controls.stop();
  }, [seen, intro, reduced]);

  const moveTo = (clientX: number) => {
    const rect = box.current?.getBoundingClientRect();
    if (rect) setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    touched.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    handle.current?.focus({ preventScroll: true });
    if (e.pointerType === "touch") {
      // A swipe up the page must not knock the divider on its way past.
      pressed.current = { x: e.clientX, y: e.clientY };
      return;
    }
    setDragging(true);
    moveTo(e.clientX);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const from = pressed.current;
    if (from) {
      const dx = Math.abs(e.clientX - from.x);
      if (dx < 4 || dx < Math.abs(e.clientY - from.y)) return;
      pressed.current = null;
      setDragging(true);
    } else if (!dragging) return;
    moveTo(e.clientX);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    // Never became a drag, so it was a tap: move the divider there.
    if (pressed.current) moveTo(e.clientX);
    stop();
  };

  const stop = () => {
    pressed.current = null;
    setDragging(false);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 3;
    const next: Record<string, number> = {
      ArrowLeft: position - step,
      ArrowDown: position - step,
      ArrowRight: position + step,
      ArrowUp: position + step,
      Home: 0,
      End: 100,
    };
    if (!(e.key in next)) return;
    e.preventDefault();
    touched.current = true;
    setPosition(clamp(next[e.key]));
  };

  return (
    <div
      ref={box}
      data-dragging={dragging}
      onPointerDown={onPointerDown}
      // Keeps focus on the handle, so arrow keys work straight after a drag.
      onMouseDown={(e) => e.preventDefault()}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={stop}
      className={`group/compare relative cursor-ew-resize touch-pan-y overflow-hidden bg-charcoal select-none ${className}`}
    >
      <Image
        src={after.src}
        alt={after.alt}
        fill
        sizes={sizes}
        draggable={false}
        className="object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={before.src}
          alt={before.alt}
          fill
          sizes={sizes}
          draggable={false}
          className="object-cover"
        />
      </div>

      <span
        className="pointer-events-none absolute bottom-4 left-4 rounded-[2px] bg-black/80 px-3 py-1.5 text-sm text-white transition-opacity duration-300"
        style={{ opacity: position > 22 ? 1 : 0 }}
      >
        {beforeLabel}
      </span>
      <span
        className="pointer-events-none absolute right-4 bottom-4 rounded-[2px] bg-white px-3 py-1.5 text-sm text-black transition-opacity duration-300"
        style={{ opacity: position < 78 ? 1 : 0 }}
      >
        {afterLabel}
      </span>

      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white"
        style={{ left: `${position}%` }}
      />
      <div
        ref={handle}
        role="slider"
        tabIndex={0}
        aria-label={name}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% ${beforeLabel}, ${Math.round(100 - position)}% ${afterLabel}`}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 grid size-13 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow-[0_6px_24px_rgb(0_0_0/0.6)] transition-[scale] duration-300 ease-lift group-hover/compare:scale-110 group-data-[dragging=true]/compare:scale-90"
        style={{ left: `clamp(1.8rem, ${position}%, calc(100% - 1.8rem))` }}
      >
        <MoveHorizontal aria-hidden strokeWidth={1.75} className="size-5" />
      </div>
    </div>
  );
}
