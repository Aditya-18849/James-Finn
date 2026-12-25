import { ArrowUpRight, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Tilt } from "@/components/ui/Tilt";
import { gym, photos } from "@/config/site";

/** Facts below come from James's brief and his PureGym profile. */
const chapters: { figure: ReactNode; unit: string; text: string }[] = [
  {
    figure: <CountUp to={16} />,
    unit: "years old",
    text: "James started training at 16. He describes himself back then as insecure and lanky, a teenager who wanted to build muscle and get bigger.",
  },
  {
    figure: <CountUp to={20} />,
    unit: "stone",
    text: "He did get bigger. Over the years his weight reached around 20 stone, a time he describes as unhealthy and unhappy.",
  },
  {
    figure: <CountUp to={5} />,
    unit: "stone lost",
    text: "Then he changed how he ate, how he trained and how he lived. He reports losing five stone in a manageable, healthy way, and it shapes how he helps other people now.",
  },
];

const philosophy = [
  "Sustainable progress",
  "Consistent training",
  "Structured nutrition",
  "Realistic lifestyle changes",
  "Accountability",
  "Physical and mental well-being",
];

const credentials: { title: ReactNode; detail: string }[] = [
  {
    title: "BSc (Hons) Sport and Exercise Science",
    detail: "Loughborough University",
  },
  { title: "Level 3 Personal Trainer", detail: "The UK standard for personal trainers" },
  {
    title: "Level 1 British Powerlifting Coach",
    detail: "The sport of squat, bench press and deadlift",
  },
  {
    title: (
      <>
        More than <CountUp to={3} /> years coaching
      </>
    ),
    detail: "According to his official PureGym profile",
  },
];

const specialisms = [
  "Strength and conditioning",
  "Powerlifting",
  "Bodybuilding",
  "Muscle development",
  "Weight loss",
  "Physique transformation",
];

export function About() {
  return (
    <section
      id="about"
      data-stage="about"
      tabIndex={-1}
      className="section-y px-gutter relative outline-none"
    >
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1.25fr_1fr] lg:items-end">
        <div>
          <h2 className="display display-xl reveal text-white">
            More than just training.
          </h2>
          <p className="display reveal mt-8 max-w-[18ch] text-[clamp(1.9rem,3.2vw,3.25rem)] leading-[0.95] text-silver">
            Built through experience. Backed by knowledge.
          </p>
        </div>
        <PhotoSlot
          photo={photos.portrait}
          label="A photograph of James goes here."
          sizes="(min-width: 1024px) 40vw, 92vw"
          className="aspect-[4/5] max-lg:max-h-[34rem] max-lg:w-full"
        />
      </div>

      <div className="mt-24 md:mt-40">
        {chapters.map((c) => (
          <div
            key={c.unit}
            className="grid gap-x-16 gap-y-4 border-t-2 border-steel py-10 md:min-h-[72svh] md:grid-cols-[1.25fr_1fr] md:py-14"
          >
            <p className="md:sticky md:top-28 md:self-start">
              <span className="block font-display text-[clamp(9rem,27vw,27rem)] leading-[0.76] tracking-[-0.02em] text-white tabular-nums">
                {c.figure}
              </span>
              <span className="display display-md mt-5 block text-silver">
                {c.unit}
              </span>
            </p>
            <p className="max-w-[34ch] self-end text-xl leading-relaxed text-pretty text-offwhite md:text-2xl md:leading-relaxed">
              {c.text}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-x-16 gap-y-10 border-t-2 border-steel pt-14 md:mt-0 lg:grid-cols-[1fr_1.6fr]">
        <h3 className="display display-md max-w-[10ch] text-white lg:sticky lg:top-32 lg:self-start">
          What he coaches by
        </h3>
        <ul>
          {philosophy.map((p) => (
            <li
              key={p}
              className="reveal display py-2.5 text-[clamp(2.3rem,5.6vw,6rem)] text-offwhite"
            >
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-28 md:mt-40">
        <h3 className="display display-lg reveal text-white">Qualified to coach</h3>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {credentials.map((c) => (
            <li key={c.detail} className="tip-up">
              <Tilt className="h-full" strength={7}>
                <div className="flex h-full min-h-56 flex-col justify-between gap-10 bg-linear-150 from-steel via-charcoal to-graphite p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.18)] md:min-h-72 md:p-9">
                  <p className="display max-w-[17ch] text-[clamp(2.1rem,3.5vw,3.6rem)] text-white">
                    {c.title}
                  </p>
                  <p className="text-silver">{c.detail}</p>
                </div>
              </Tilt>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-20 grid gap-x-16 gap-y-14 md:mt-28 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h3 className="text-lg font-semibold text-white">Specialist areas</h3>
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {specialisms.map((s) => (
              <li
                key={s}
                className="border-t border-white/14 py-3.5 text-lg text-offwhite"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="panel flex flex-col p-6 md:p-10">
          <h3 className="display display-md text-white">
            Training at PureGym Hull Clough Road
          </h3>
          <p className="mt-6 flex gap-3 text-lg leading-relaxed text-offwhite">
            <MapPin
              aria-hidden
              strokeWidth={1.5}
              className="mt-1 size-5 shrink-0 text-silver"
            />
            {gym.address}
          </p>
          <a
            href={gym.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 self-start text-lg text-white underline decoration-silver/50 underline-offset-[6px] transition-colors hover:decoration-white"
          >
            James’s official PureGym profile
            <ArrowUpRight aria-hidden strokeWidth={1.75} className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
