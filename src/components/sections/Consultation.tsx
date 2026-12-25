import { SectionHeading } from "@/components/ui/Heading";
import { ContactOptions } from "./ContactOptions";
import { EnquiryForm } from "./EnquiryForm";

const stages = [
  {
    n: "01",
    title: "Discover",
    text: "Understand your goals, experience, current routine and challenges.",
  },
  {
    n: "02",
    title: "Plan",
    text: "Discuss the most appropriate training and coaching structure.",
  },
  {
    n: "03",
    title: "Execute",
    text: "Start following a structured programme with accountability and ongoing guidance.",
  },
];

export function Consultation() {
  return (
    <section
      id="contact"
      data-stage="contact"
      tabIndex={-1}
      className="section-y px-gutter relative outline-none"
    >
      <SectionHeading
        className="lg:w-4/5"
        lead="Whether you’re starting from scratch, building muscle or looking to take your strength further, let’s discuss a coaching approach that works for you."
      >
        Let’s build your next chapter.
      </SectionHeading>

      <ol className="mt-16 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-0">
        {stages.map((s) => (
          <li key={s.n} className="reveal relative md:pr-10">
            <div className="relative flex items-center">
              <span className="font-display font-semibold tracking-tight text-5xl leading-none text-teal tabular-nums md:text-6xl">
                {s.n}
              </span>
              <span
                aria-hidden
                className="draw-x ml-5 hidden h-px grow bg-line md:-mr-5 md:block"
              />
            </div>
            <h3 className="display mt-5 text-3xl text-ink">{s.title}</h3>
            <p className="mt-3 max-w-[34ch] leading-relaxed text-muted">
              {s.text}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-20 grid gap-x-16 gap-y-14 md:mt-28 lg:grid-cols-[1.35fr_1fr]">
        <EnquiryForm />
        <ContactOptions />
      </div>
    </section>
  );
}
