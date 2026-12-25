"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useId, useState } from "react";
import { CtaLink } from "@/components/ui/Cta";
import { SectionHeading } from "@/components/ui/Heading";
import {
  calculateBmi,
  categoriseBmi,
  cmToFeetInches,
  feetInchesToCm,
  kgToStonePounds,
  LIMITS,
  stonePoundsToKg,
} from "@/lib/bmi";
import { useCalmMotion } from "@/lib/useCalmMotion";

type Units = "metric" | "imperial";
type Fields = { cm: string; kg: string; ft: string; inch: string; st: string; lb: string };

const parse = (v: string) => {
  const s = v.trim().replace(",", ".");
  return /^\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
};
const blankAsZero = (v: string) => (v.trim() === "" ? 0 : parse(v));
const tidy = (n: number) => String(Math.round(n * 10) / 10);

function readHeight(f: Fields, units: Units) {
  if (units === "metric") return parse(f.cm);
  const inches = blankAsZero(f.inch);
  return inches < 12 ? feetInchesToCm(parse(f.ft), inches) : NaN;
}
function readWeight(f: Fields, units: Units) {
  if (units === "metric") return parse(f.kg);
  const pounds = blankAsZero(f.lb);
  return pounds < 14 ? stonePoundsToKg(parse(f.st), pounds) : NaN;
}

const inRange = (n: number, { min, max }: { min: number; max: number }) =>
  n >= min - 0.05 && n <= max + 0.05;

const SCALE = { min: 15, max: 40 };
const toPercent = (bmi: number) =>
  Math.min(100, Math.max(0, ((bmi - SCALE.min) / (SCALE.max - SCALE.min)) * 100));

const segments = [
  { id: "under", from: 15, to: 18.5, tone: "bg-[#7fb3bb]", label: "Under 18.5" },
  { id: "healthy", from: 18.5, to: 25, tone: "bg-white", label: "18.5 to 24.9" },
  { id: "over", from: 25, to: 30, tone: "bg-[#7fb3bb]", label: "25 to 29.9" },
  { id: "obesity", from: 30, to: 40, tone: "bg-[#4a8a94]", label: "30 or above" },
];

function Field({
  label,
  unit,
  value,
  onChange,
  invalid,
  describedBy,
}: {
  label: string;
  unit: string;
  value: string;
  onChange: (v: string) => void;
  invalid: boolean;
  describedBy: string;
}) {
  const id = useId();
  return (
    <div className="min-w-0 grow basis-0">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="flex items-baseline gap-2 border-b-2 border-muted/50 transition-colors duration-300 focus-within:border-ink has-[[aria-invalid=true]]:border-ink">
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          placeholder="0"
          maxLength={6}
          value={value}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          onChange={(e) => onChange(e.target.value)}
          className="w-full min-w-0 bg-transparent pt-2 font-display font-semibold tracking-tight text-5xl leading-none text-ink outline-none placeholder:text-[#5f686a] md:text-6xl"
        />
        <span aria-hidden className="pb-1 text-lg text-muted">
          {unit}
        </span>
      </div>
    </div>
  );
}

export function Bmi() {
  const [units, setUnits] = useState<Units>("metric");
  const [fields, setFields] = useState<Fields>({
    cm: "", kg: "", ft: "", inch: "", st: "", lb: "",
  });
  const ids = { height: useId(), weight: useId() };
  const reduced = useCalmMotion();

  const height = readHeight(fields, units);
  const weight = readWeight(fields, units);
  const heightOk = inRange(height, LIMITS.heightCm);
  const weightOk = inRange(weight, LIMITS.weightKg);
  const heightTouched = units === "metric" ? fields.cm !== "" : fields.ft !== "";
  const weightTouched = units === "metric" ? fields.kg !== "" : fields.st !== "";

  const bmi = heightOk && weightOk ? calculateBmi(weight, height / 100) : null;
  const category = bmi === null ? null : categoriseBmi(bmi);

  const shown = useMotionValue(0);
  const shownText = useTransform(shown, (v) => v.toFixed(1));
  const marker = useTransform(shown, (v) => `${toPercent(v)}%`);

  useEffect(() => {
    if (bmi === null) return;
    if (shown.get() === 0) shown.set(SCALE.min);
    const controls = animate(shown, bmi, {
      duration: reduced ? 0 : 0.9,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [bmi, shown, reduced]);

  const setField = (key: keyof Fields) => (v: string) =>
    setFields((f) => ({ ...f, [key]: v }));

  const switchTo = (next: Units) => {
    if (next === units) return;
    setFields((f) => {
      const out = { ...f };
      if (next === "imperial") {
        const h = heightOk ? cmToFeetInches(height) : null;
        const w = weightOk ? kgToStonePounds(weight) : null;
        out.ft = h ? String(h.feet) : "";
        out.inch = h ? String(h.inches) : "";
        out.st = w ? String(w.stone) : "";
        out.lb = w ? String(w.pounds) : "";
      } else {
        out.cm = heightOk ? tidy(height) : "";
        out.kg = weightOk ? tidy(weight) : "";
      }
      return out;
    });
    setUnits(next);
  };

  const heightHint =
    units === "metric" ? "Between 120 and 230 cm" : "Between 3 ft 11.5 and 7 ft 6";
  const weightHint =
    units === "metric" ? "Between 30 and 300 kg" : "Between 4 st 11 and 47 st 3";

  return (
    <section
      id="bmi"
      data-stage="bmi"
      tabIndex={-1}
      className="section-y px-gutter relative outline-none"
    >
      <div className="md:ml-auto md:w-[72%]">
        <SectionHeading
          size="display-lg"
          lead="Get a basic indication of your BMI and use it as a starting point for a more personalised fitness conversation."
        >
          Understand your starting point.
        </SectionHeading>
      </div>

      <div className="tip-up panel mt-14 grid md:mt-20 lg:grid-cols-[1fr_1.35fr]">
        <div className="p-6 md:p-12">
          <div
            role="group"
            aria-label="Measurement units"
            className="grid grid-cols-2 rounded-full bg-mist p-1"
          >
            {(["metric", "imperial"] as const).map((u) => (
              <button
                key={u}
                type="button"
                aria-pressed={units === u}
                onClick={() => switchTo(u)}
                className="min-h-11 cursor-pointer rounded-full text-muted capitalize transition-colors duration-300 hover:text-ink aria-pressed:bg-ink aria-pressed:font-semibold aria-pressed:text-paper"
              >
                {u}
              </button>
            ))}
          </div>

          <fieldset className="mt-10">
            <legend className="text-lg text-ink">Height</legend>
            <div className="mt-2 flex gap-6">
              {units === "metric" ? (
                <Field label="Height in centimetres" unit="cm" value={fields.cm} onChange={setField("cm")} invalid={heightTouched && !heightOk} describedBy={ids.height} />
              ) : (
                <>
                  <Field label="Height, feet" unit="ft" value={fields.ft} onChange={setField("ft")} invalid={heightTouched && !heightOk} describedBy={ids.height} />
                  <Field label="Height, inches" unit="in" value={fields.inch} onChange={setField("inch")} invalid={heightTouched && !heightOk} describedBy={ids.height} />
                </>
              )}
            </div>
            <p id={ids.height} className={`mt-3 text-sm ${heightTouched && !heightOk ? "font-semibold text-ink" : "text-muted"}`}>
              {heightHint}
            </p>
          </fieldset>

          <fieldset className="mt-9">
            <legend className="text-lg text-ink">Weight</legend>
            <div className="mt-2 flex gap-6">
              {units === "metric" ? (
                <Field label="Weight in kilograms" unit="kg" value={fields.kg} onChange={setField("kg")} invalid={weightTouched && !weightOk} describedBy={ids.weight} />
              ) : (
                <>
                  <Field label="Weight, stone" unit="st" value={fields.st} onChange={setField("st")} invalid={weightTouched && !weightOk} describedBy={ids.weight} />
                  <Field label="Weight, pounds" unit="lb" value={fields.lb} onChange={setField("lb")} invalid={weightTouched && !weightOk} describedBy={ids.weight} />
                </>
              )}
            </div>
            <p id={ids.weight} className={`mt-3 text-sm ${weightTouched && !weightOk ? "font-semibold text-ink" : "text-muted"}`}>
              {weightHint}
            </p>
          </fieldset>
          <p className="mt-9 text-sm leading-relaxed text-muted">
            For adults aged 18 and over. Your figures stay in this browser and
            are not saved or sent.
          </p>
        </div>

        <div className="flex flex-col rounded-b-3xl bg-teal-deep p-6 text-white md:p-12 lg:rounded-l-none lg:rounded-r-3xl">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div>
              <p className="text-lg text-white">Your BMI</p>
              <p
                aria-hidden
                data-testid="bmi-value"
                className={`font-display font-semibold tracking-tight text-[clamp(5.5rem,12.5vw,11.5rem)] leading-[0.86] ${bmi === null ? "text-[#7fb3bb]" : "text-white"}`}
              >
                {bmi === null ? "00.0" : <motion.span>{shownText}</motion.span>}
              </p>
            </div>
            <p className="display-md display max-w-[9ch] pb-1 text-white" aria-hidden>
              {category?.label ?? ""}
            </p>
          </div>

          <div className="relative mt-10 pt-7" aria-hidden>
            <div className="flex h-5 gap-[3px]">
              {segments.map((s) => (
                <div
                  key={s.id}
                  style={{ flexGrow: s.to - s.from }}
                  className={`basis-0 origin-bottom transition-[scale,opacity] duration-700 ease-lift ${s.tone} ${
                    category && category.id !== s.id ? "opacity-45" : ""
                  } ${category?.id === s.id ? "scale-y-140" : ""}`}
                />
              ))}
            </div>
            {bmi !== null ? (
              <motion.span
                style={{ left: marker }}
                className="absolute top-0 -ml-2 h-0 w-0 border-x-8 border-t-[12px] border-x-transparent border-t-white"
              />
            ) : null}
            <div className="mt-3 flex gap-[3px] text-xs text-[#c3dadd] md:text-sm">
              {segments.map((s) => (
                <span key={s.id} style={{ flexGrow: s.to - s.from }} className="basis-0 leading-tight">
                  {s.label}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-9 min-h-36 md:min-h-32" role="status">
            {category && bmi !== null ? (
              <>
                <p className="sr-only">
                  Your BMI is {bmi.toFixed(1)}. Category: {category.label}.
                </p>
                <p className="max-w-[58ch] leading-relaxed text-white">
                  {category.explanation}
                </p>
                <p className="mt-3 max-w-[58ch] leading-relaxed text-[#c3dadd]">
                  <strong className="font-semibold text-white">Next step: </strong>
                  {category.nextStep}
                </p>
              </>
            ) : (
              <p className="max-w-[50ch] leading-relaxed text-white">
                Enter your height and weight to see your BMI, where it sits on
                the adult scale and what to look at next.
              </p>
            )}
          </div>

          <div className="mt-6">
            <CtaLink
              look="light" to="contact" event="consultation_cta_click" source="bmi">
              Discuss your fitness goals
            </CtaLink>
          </div>
        </div>
      </div>

      <p className="mt-6 max-w-[86ch] text-sm leading-relaxed text-muted">
        BMI is a general screening measure, not a diagnosis or a complete
        assessment of health or body composition. It does not distinguish muscle
        from fat. The NHS uses lower thresholds for people from some ethnic
        backgrounds.
      </p>
    </section>
  );
}
