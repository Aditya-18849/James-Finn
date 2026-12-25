"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import { useCalmMotion } from "@/lib/useCalmMotion";

const lines = ["Your body.", "Your discipline.", "Your transformation."];

function Line({
  text,
  index,
  progress,
  still,
}: {
  text: string;
  index: number;
  progress: MotionValue<number>;
  still: boolean;
}) {
  const start = 0.1 + index * 0.24;
  const color = useTransform(
    progress,
    [start, start + 0.16],
    ["#b3bfbd", "#101617"],
  );
  const x = useTransform(progress, [start - 0.1, start + 0.16], ["-2.5vw", "0vw"]);
  return (
    <motion.span className="block" style={still ? { color: "#101617" } : { color, x }}>
      {text}
    </motion.span>
  );
}

/** Oversized statement that lights up line by line while pinned. */
export function Creed() {
  const ref = useRef<HTMLElement>(null);
  const still = useCalmMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.6", "end end"],
  });
  return (
    <section
      ref={ref}
      data-stage="creed"
      className="relative h-[165svh] motion-reduce:h-auto"
    >
      <div className="px-gutter sticky top-0 flex h-svh items-center">
        <p className="display text-[min(8.8vw,24svh)] text-ink max-md:text-[10.6vw]">
          {lines.map((text, i) => (
            <Line
              key={text}
              text={text}
              index={i}
              progress={scrollYProgress}
              still={still}
            />
          ))}
        </p>
      </div>
    </section>
  );
}
