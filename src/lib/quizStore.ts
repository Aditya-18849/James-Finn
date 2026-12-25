import { useSyncExternalStore } from "react";
import { sceneState } from "@/components/scene/state";
import { isComplete, quizSteps, type QuizAnswers, type QuizKey } from "./quiz";

type QuizState = { answers: QuizAnswers; step: number; finished: boolean };

const KEY = "jf-quiz";
const initial: QuizState = { answers: {}, step: 0, finished: false };

let state: QuizState = initial;
let restored = false;
const listeners = new Set<() => void>();

function syncScene() {
  sceneState.quizLoad = quizSteps.filter((s) => state.answers[s.key]).length;
}

/** Answers survive a refresh in this tab and are never sent anywhere. */
function restore() {
  restored = true;
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    if (!saved || typeof saved !== "object") return;
    const answers: Record<string, string> = {};
    for (const { key, options } of quizSteps) {
      const value = saved.answers?.[key];
      if (options.includes(value)) answers[key] = value;
    }
    const step = Number.isInteger(saved.step)
      ? Math.min(Math.max(saved.step, 0), quizSteps.length - 1)
      : 0;
    const typed = answers as QuizAnswers;
    state = {
      answers: typed,
      step,
      finished: Boolean(saved.finished) && isComplete(typed),
    };
    syncScene();
  } catch {
    // Storage is blocked or damaged: start fresh.
  }
}

function set(next: QuizState) {
  state = next;
  syncScene();
  try {
    sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private browsing: the quiz still works, it just will not persist.
  }
  listeners.forEach((l) => l());
}

export const quizStore = {
  answer: (key: QuizKey, value: string) =>
    set({ ...state, answers: { ...state.answers, [key]: value } }),
  goTo: (step: number) => set({ ...state, step, finished: false }),
  finish: () => {
    if (isComplete(state.answers)) set({ ...state, finished: true });
  },
  reset: () => set(initial),
};

export function useQuiz() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => {
      if (!restored) restore();
      return state;
    },
    () => initial,
  );
}
