import { CompareCard } from "@/components/ui/CompareCard";
import { CtaLink } from "@/components/ui/Cta";
import { demoGallery, transformations } from "@/config/site";
import { HorizontalTrack } from "./HorizontalTrack";

/**
 * Shown when there are no client photographs and no demo photos. These are
 * renders of equipment and say so. They are never presented as results.
 */
const principles = [
  {
    id: "load",
    title: "Add a little, often",
    text: "The bar starts empty for everyone. Small, planned increases are what fill it.",
    before: { src: "/stills/bar-empty.webp", alt: "Render of an empty barbell" },
    after: {
      src: "/stills/bar-loaded.webp",
      alt: "Render of the same barbell loaded with plates",
    },
    beforeLabel: "Empty bar",
    afterLabel: "Loaded bar",
  },
  {
    id: "structure",
    title: "Structure beats effort alone",
    text: "Same plates, same work. Order is what lets you build on last week.",
    before: {
      src: "/stills/plates-scattered.webp",
      alt: "Render of weight plates lying in no order",
    },
    after: {
      src: "/stills/plates-stacked.webp",
      alt: "Render of the same plates stacked neatly by size",
    },
    beforeLabel: "Scattered",
    afterLabel: "Structured",
  },
  {
    id: "consistency",
    title: "Turn up again",
    text: "One session changes very little. A long row of ordinary ones changes a lot.",
    before: { src: "/stills/session-one.webp", alt: "Render of one dumbbell" },
    after: {
      src: "/stills/session-many.webp",
      alt: "Render of a long row of matching dumbbells",
    },
    beforeLabel: "One session",
    afterLabel: "Every week",
  },
];

const caption = "mt-6 grid gap-x-10 gap-y-3 md:grid-cols-[1fr_1.1fr] flat:grid-cols-1";
const title = "display text-[clamp(2rem,3.1vw,3.3rem)] text-white";

export function Transformations() {
  const hasClients = transformations.length > 0;
  const hasDemo = demoGallery.length > 0;

  const intro = (
    <div className="max-md:pb-14">
      <h2 className="display display-xl text-white max-md:reveal pin:text-[min(10.5vw,17svh)]">
        Progress speaks louder.
      </h2>
      <p className="mt-7 max-w-[44ch] text-lg leading-relaxed text-pretty text-silver">
        Every transformation starts with a decision. Structured training,
        consistency and accountability turn that decision into progress.
      </p>
      {hasClients ? null : (
        <p className="mt-5 max-w-[44ch] leading-relaxed text-pretty text-silver">
          {hasDemo
            ? "The people below are models in free stock photos, not James’s clients. His clients’ own photographs go here once he has permission to share them. Drag to compare."
            : "Client photographs appear here once James has permission to share them. Until then, these are the ideas behind the coaching. Drag to compare."}
        </p>
      )}
    </div>
  );

  const cards = hasClients
    ? transformations.map((t) => (
        <CompareCard
          key={t.id}
          title={t.name}
          before={t.before}
          after={t.after}
          beforeLabel="Before"
          afterLabel="After"
          imageClassName="compare-frame"
        >
          <div className={caption}>
            <div>
              <h3 className={title}>{t.name}</h3>
              <p className="mt-1 text-silver">{t.duration}</p>
            </div>
            <div>
              {t.testimonial ? (
                <blockquote className="leading-relaxed text-offwhite">
                  “{t.testimonial}”
                </blockquote>
              ) : null}
              <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
                {t.metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="text-sm text-silver">{m.label}</dt>
                    <dd className="text-xl text-white">{m.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </CompareCard>
      ))
    : (hasDemo ? demoGallery : principles).map((p) => (
        <CompareCard
          key={p.id}
          title={p.title}
          before={p.before}
          after={p.after}
          beforeLabel={p.beforeLabel}
          afterLabel={p.afterLabel}
          imageClassName="compare-frame"
          badge={"credit" in p ? "Demo photo" : undefined}
        >
          <div className={caption}>
            <h3 className={title}>{p.title}</h3>
            <div className="max-w-[44ch]">
              <p className="leading-relaxed text-offwhite">{p.text}</p>
              <p className="mt-2 text-sm text-silver">
                {"credit" in p
                  ? `Stock photo, not a client result. ${p.credit} / Unsplash`
                  : "Illustration, not a client result."}
              </p>
            </div>
          </div>
        </CompareCard>
      ));

  const outro = (
    <div className="max-md:pt-8">
      <p className="display display-xl text-white pin:text-[min(10.5vw,17svh)]">
        Your progress could be next.
      </p>
      <div className="mt-9">
        <CtaLink
          to="contact"
          event="consultation_cta_click"
          source="transformations"
        >
          Start your journey
        </CtaLink>
      </div>
    </div>
  );

  return <HorizontalTrack intro={intro} cards={cards} outro={outro} />;
}
