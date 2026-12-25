"use client";

import { ArrowLeft, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef } from "react";
import { useEnquiry } from "@/components/providers/EnquiryProvider";
import { CtaButton, CtaLink } from "@/components/ui/Cta";
import { SectionHeading } from "@/components/ui/Heading";
import { buildResult, isComplete, quizSteps, summariseQuiz } from "@/lib/quiz";
import { quizStore, useQuiz } from "@/lib/quizStore";
import { track } from "@/lib/track";

const plateHeights = ["h-12", "h-12", "h-10", "h-8", "h-6"];

/** Each answer adds a plate. The 3D bar beside the quiz does the same. */
function PlateProgress({ done, step }: { done: number; step: number }) {
  return (
    <div
      role="progressbar"
      aria-label="Quiz progress"
      aria-valuemin={0}
      aria-valuemax={quizSteps.length}
      aria-valuenow={done}
      aria-valuetext={`${done} of ${quizSteps.length} questions answered`}
      className="flex items-center gap-5"
    >
      <div className="relative flex h-12 w-44 items-center">
        <span className="absolute inset-x-0 h-1.5 rounded-r-full bg-line" />
        <span className="absolute left-0 h-5 w-2 rounded-[1px] bg-muted" />
        <span className="relative ml-3 flex items-center gap-1">
          {plateHeights.map((h, i) => (
            <span
              key={i}
              className={`w-4 rounded-md bg-teal transition-[translate,opacity] duration-700 ease-lift ${h} ${
                i < done ? "" : "translate-x-24 opacity-0"
              }`}
            />
          ))}
        </span>
      </div>
      <span aria-hidden className="text-muted tabular-nums">
        {step + 1} of {quizSteps.length}
      </span>
    </div>
  );
}

const noteStart = "From the quiz:";

export function Quiz() {
  const { answers, step, finished } = useQuiz();
  const { enquiry, update } = useEnquiry();
  const moved = useRef(false);
  const timer = useRef<number>(undefined);

  const current = quizSteps[step];
  const selected = answers[current.key];
  const done = quizSteps.filter((s) => answers[s.key]).length;
  const result = finished && isComplete(answers) ? buildResult(answers) : null;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  /** Runs as each new question appears, so screen readers announce it. */
  const focusOnArrival = useCallback((el: HTMLHeadingElement | null) => {
    if (!el || !moved.current) return;
    moved.current = false;
    el.focus({ preventScroll: true });
  }, []);

  const goTo = (next: number) => {
    window.clearTimeout(timer.current);
    moved.current = true;
    if (next >= quizSteps.length) {
      quizStore.finish();
      track("quiz_complete");
    } else {
      quizStore.goTo(next);
    }
  };

  const choose = (value: string) => {
    window.clearTimeout(timer.current);
    quizStore.answer(current.key, value);
    timer.current = window.setTimeout(() => goTo(step + 1), 420);
  };

  /** Copies the answers into the enquiry form without losing typed text. */
  const sendToForm = () => {
    if (!isComplete(answers)) return;
    const typed = enquiry.message
      .split("\n")
      .filter((line) => !line.startsWith(noteStart))
      .join("\n")
      .trim();
    update({
      goal: answers.goal,
      coachingType: answers.format,
      experience: answers.experience,
      message: [summariseQuiz(answers), typed].filter(Boolean).join("\n"),
    });
  };

  return (
    <section
      id="quiz"
      data-stage="quiz"
      tabIndex={-1}
      className="section-y px-gutter relative outline-none"
    >
      <SectionHeading lead="Your goals determine your approach. Let’s understand what you want to achieve.">
        What are you training for?
      </SectionHeading>

      <div className="mt-14 min-h-[38rem] md:mt-20 md:min-h-[41rem] lg:w-[60%]">
        <AnimatePresence mode="wait" initial={false}>
          {result ? (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="panel p-6 md:p-12"
            >
              <h3
                ref={focusOnArrival}
                tabIndex={-1}
                className="display display-md text-ink outline-none"
              >
                Your training direction
              </h3>
              <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-pretty text-body">
                {result.message}
              </p>
              <dl className="mt-9 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {[
                  ["Primary goal", result.goal, null],
                  ["Suggested frequency", result.frequency, result.frequencyReason],
                  ["Coaching format", result.format, result.formatReason],
                  ["Focus on first", result.focus, result.focusReason],
                ].map(([term, value, reason]) => (
                  <div key={term}>
                    <dt className="text-sm text-muted">{term}</dt>
                    <dd>
                      <span className="mt-1.5 block font-display font-semibold tracking-tight text-[1.35rem] leading-none text-ink">
                        {value}
                      </span>
                      {reason ? (
                        <span className="mt-2 block leading-relaxed text-muted">
                          {reason}
                        </span>
                      ) : null}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
                <CtaLink
                  to="contact"
                  event="consultation_cta_click"
                  source="quiz"
                  onClick={sendToForm}
                >
                  Get a personalised coaching plan
                </CtaLink>
                <button
                  type="button"
                  onClick={() => {
                    moved.current = true;
                    quizStore.reset();
                  }}
                  className="min-h-11 cursor-pointer text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
                >
                  Start again
                </button>
              </div>
              <p className="mt-7 text-sm leading-relaxed text-muted">
                A starting point for a conversation with James. It is not a
                medical or professional assessment.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={current.key}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <PlateProgress done={done} step={step} />
              <h3
                ref={focusOnArrival}
                id="quiz-question"
                tabIndex={-1}
                className="display display-md mt-8 text-ink outline-none"
              >
                {current.question}
              </h3>
              <ul aria-labelledby="quiz-question" className="mt-7 grid gap-2.5">
                {current.options.map((option) => {
                  const on = selected === option;
                  return (
                    <li key={option}>
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => choose(option)}
                        className="group/opt relative flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-2xl bg-card px-5 text-left text-lg text-body shadow-[inset_0_0_0_1px_rgb(16_20_21/0.14)] transition-colors duration-300 aria-pressed:text-white md:min-h-[4.5rem] md:px-7 md:text-xl"
                      >
                        <span
                          aria-hidden
                          className={`absolute inset-0 origin-left transition-[scale,background-color] duration-500 ease-lift ${
                            on
                              ? "scale-x-100 bg-teal"
                              : "scale-x-0 bg-mist group-hover/opt:scale-x-100"
                          }`}
                        />
                        <span className="relative transition-[translate] duration-500 ease-lift group-hover/opt:translate-x-2">
                          {option}
                        </span>
                        <Check
                          aria-hidden
                          strokeWidth={2.25}
                          className={`relative size-5 shrink-0 transition-opacity ${on ? "" : "opacity-0"}`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-7 flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={step === 0}
                  onClick={() => goTo(step - 1)}
                  className="inline-flex min-h-14 cursor-pointer items-center gap-3 font-semibold text-lg text-muted transition-colors hover:text-ink disabled:invisible"
                >
                  <ArrowLeft aria-hidden strokeWidth={1.75} className="size-5" />
                  Previous
                </button>
                <CtaButton
                  look="outline"
                  disabled={!selected}
                  onClick={() => goTo(step + 1)}
                >
                  {step === quizSteps.length - 1 ? "See my direction" : "Next"}
                </CtaButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
