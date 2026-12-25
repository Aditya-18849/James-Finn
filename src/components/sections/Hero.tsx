import { HeroHeadline } from "./HeroHeadline";
import { CtaLink } from "@/components/ui/Cta";
import { gym } from "@/config/site";

export function Hero() {
  return (
    <section
      id="home"
      data-stage="home"
      tabIndex={-1}
      className="relative flex min-h-[max(100svh,40rem)] short:min-h-svh flex-col justify-end overflow-x-clip outline-none"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-black via-black/70 to-transparent"
      />
      <div className="px-gutter relative pt-(--header) pb-7 md:pb-9 short:pb-5">
        <HeroHeadline />
        <div className="mt-6 flex flex-col gap-7 md:mt-8 short:mt-3 short:gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <p
            className="settle max-w-[50ch] text-[1.05rem] leading-relaxed text-pretty text-offwhite short:text-base short:leading-snug"
            style={{ animationDelay: "0.55s" }}
          >
            Structured training. Smarter nutrition. Real accountability. Build a
            stronger physique with coaching designed around your goals.
          </p>
          <div
            className="settle flex shrink-0 flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "0.7s" }}
          >
            <CtaLink
              to="contact"
              event="consultation_cta_click"
              source="hero"
              className="justify-between"
            >
              Start your transformation
            </CtaLink>
            <CtaLink to="coaching" look="outline" className="justify-between">
              Explore coaching
            </CtaLink>
          </div>
        </div>
        <div
          className="settle mt-8 hidden items-center gap-4 text-sm text-silver md:flex short:hidden"
          style={{ animationDelay: "0.9s" }}
        >
          <span
            aria-hidden
            className="relative block h-9 w-[3px] overflow-hidden bg-steel"
          >
            <span className="cue absolute inset-0 bg-white" />
          </span>
          <span>Scroll to load the bar</span>
          <span className="ml-auto">{gym.name}, and online</span>
        </div>
      </div>
    </section>
  );
}
