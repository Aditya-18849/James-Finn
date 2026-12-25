/** Values the 3D scene reads every frame. Kept out of React on purpose. */
export const sceneState = {
  /** Pointer position, -1 to 1 on both axes */
  pointer: { x: 0, y: 0 },
  /** How far through the stages the page is, for example 2.4 */
  stage: 0,
  /** Scroll position, measured in screens */
  scroll: 0,
  /** Top of each stage, measured in screens */
  tops: [] as number[],
  /** Plates loaded by the quiz, 0 to 5 */
  quizLoad: 0,
};

/** Order matters: these match the data-stage attributes down the page. */
export const STAGES = [
  "home",
  "creed",
  "transformations",
  "bmi",
  "quiz",
  "contact",
  "coaching",
  "about",
  "footer",
] as const;

export type Stage = (typeof STAGES)[number];

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Watches section positions and turns scroll into a stage number. Positions
 * are measured on resize only, so scrolling never forces layout.
 */
export function trackStages() {
  let tops: number[] = [];
  let vh = window.innerHeight;

  const measure = () => {
    vh = window.innerHeight;
    tops = STAGES.map((id) => {
      const el = document.querySelector<HTMLElement>(`[data-stage="${id}"]`);
      return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
    });
    sceneState.tops = tops.map((top) => top / vh);
  };
  const update = () => {
    let stage = 0;
    for (let i = 1; i < tops.length; i++) {
      stage += clamp01((window.scrollY + vh - tops[i]) / vh);
    }
    sceneState.stage = stage;
    sceneState.scroll = window.scrollY / vh;
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    sceneState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    sceneState.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
  };

  measure();
  update();
  const ro = new ResizeObserver(() => {
    measure();
    update();
  });
  ro.observe(document.body);
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("pointermove", onMove, { passive: true });
  return () => {
    ro.disconnect();
    window.removeEventListener("scroll", update);
    window.removeEventListener("pointermove", onMove);
  };
}
