import { getImageProps } from "next/image";
import { HeroHeadline } from "./HeroHeadline";
import { CtaLink } from "@/components/ui/Cta";
import { gym, photos } from "@/config/site";

/** James, edge to edge. Upright screens get their own crop of the photo. */
function HeroPhoto() {
  if (!photos.hero) return null;
  const { wide, tall } = photos.hero;
  const shared = { sizes: "100vw", quality: 75 };
  const { props: upright } = getImageProps({ ...tall, ...shared });
  const { props: img } = getImageProps({
    ...wide,
    ...shared,
    loading: "eager",
    fetchPriority: "high",
  });
  return (
    <picture>
      <source
        media="(max-aspect-ratio: 1/1)"
        srcSet={upright.srcSet}
        sizes="100vw"
      />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is in the props */}
      <img
        {...img}
        className="hero-push absolute inset-0 size-full object-cover object-[78%_0%] portrait:object-top"
      />
    </picture>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      data-stage="home"
      tabIndex={-1}
      className="relative flex min-h-[max(100svh,40rem)] flex-col justify-end overflow-clip bg-teal-deep text-white outline-none [--focus:#fff] short:min-h-svh"
    >
      <HeroPhoto />
      {/* Darkens only where the words sit: the left side, or the lower half on upright screens. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-r from-teal-deep/85 via-teal-deep/35 via-45% to-transparent to-65% portrait:hidden"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 hidden h-[68%] bg-linear-to-t from-teal-deep via-teal-deep/90 via-50% to-transparent portrait:block"
      />
      <div className="px-gutter relative pt-(--header) pb-7 md:pb-12 low:pb-4 short:pb-5">
        <HeroHeadline />
        <p
          className="settle mt-5 max-w-[42ch] text-[1.05rem] leading-relaxed text-pretty text-white md:mt-7 md:text-lg md:leading-relaxed short:mt-3 low:mt-3 low:text-base low:leading-snug short:text-base short:leading-snug"
          style={{ animationDelay: "0.4s" }}
        >
          Structured training. Smarter nutrition. Real accountability. Build a
          stronger physique with coaching designed around your goals.
        </p>
        <div
          className="settle mt-7 flex flex-col gap-3 sm:flex-row md:mt-9 low:mt-4 low:gap-2 short:mt-4"
          style={{ animationDelay: "0.5s" }}
        >
          <CtaLink
            to="contact"
            event="consultation_cta_click"
            source="hero"
            look="light"
            className="justify-between"
          >
            Start your transformation
          </CtaLink>
          <CtaLink to="coaching" look="glass" className="justify-between">
            Explore coaching
          </CtaLink>
        </div>
        <p
          className="settle mt-10 hidden text-white/90 md:block short:hidden"
          style={{ animationDelay: "0.6s" }}
        >
          {gym.name}, and online
        </p>
      </div>
    </section>
  );
}
