"use client";

import type { ReactNode } from "react";
import { useEnquiry } from "@/components/providers/EnquiryProvider";
import { CtaLink } from "@/components/ui/Cta";
import { SectionHeading } from "@/components/ui/Heading";
import { Tilt } from "@/components/ui/Tilt";
import {
  gym,
  PRICE_UNKNOWN,
  programmes,
  type CoachingType,
} from "@/config/site";

function Features({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((f) => (
        <li
          key={f}
          className="border-t border-ink/12 py-3 leading-snug text-body"
        >
          {f}
        </li>
      ))}
    </ul>
  );
}

function ProgrammeCard({
  title,
  description,
  features,
  price,
  cta,
  source,
  coachingType,
  extra,
}: {
  title: string;
  description: string;
  features: string[];
  price: string | null;
  cta: string;
  source: string;
  coachingType: CoachingType;
  extra?: ReactNode;
}) {
  const { update } = useEnquiry();
  return (
    <Tilt className="group/card h-full rounded-3xl">
      <article className="panel flex h-full flex-col">
        <div className="flex grow flex-col p-6 md:p-10">
          <h3 className="display display-lg text-ink">
            {title}
          </h3>
          <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-pretty text-muted">
            {description}
          </p>
          <Features items={features} className="mt-8" />
          {extra}
          <div className="mt-auto pt-9">
            <p className="font-display font-semibold tracking-tight text-2xl leading-none text-ink">
              {price ?? PRICE_UNKNOWN}
            </p>
            <CtaLink
              to="contact"
              event="coaching_enquiry"
              source={source}
              onClick={() => update({ coachingType })}
              className="mt-6 w-full justify-between"
            >
              {cta}
            </CtaLink>
          </div>
        </div>
      </article>
    </Tilt>
  );
}

function ShredCard() {
  const p = programmes.shred;
  const live = p.status === "live";
  const { enquiry, update } = useEnquiry();
  const note = `I'd like to ask about ${p.title}.`;

  return (
    <Tilt strength={2.5} className="group/card rounded-3xl">
      <article className="relative grid overflow-hidden rounded-3xl bg-teal text-white [--focus:#fff] lg:grid-cols-[1.25fr_1fr]">
        <div className="relative flex min-h-[24rem] flex-col justify-between p-6 md:p-10">
          <p className="max-w-[44ch] text-lg leading-snug font-semibold">
            {live
              ? `Open for enquiries. ${p.duration}, one-to-one.`
              : "Past New Year programme. Not currently on offer."}
          </p>
          <h3 className="display mt-14 text-[clamp(3.6rem,8.6vw,9rem)] leading-[0.92]">
            {p.title}
          </h3>
        </div>
        <div className="flex flex-col p-6 md:p-10 lg:pl-0">
          <p className="leading-relaxed">
            {live
              ? "What the six weeks include:"
              : "What it included when James last ran it:"}
          </p>
          <ul className="mt-4">
            {p.features.map((f) => (
              <li key={f} className="border-t border-white/30 py-3 leading-snug">
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            {live ? (
              <p className="font-display font-semibold tracking-tight text-5xl leading-none">
                {p.price} <span className="text-2xl">{p.priceNote}</span>
              </p>
            ) : (
              <>
                <p className="font-display font-semibold tracking-tight text-2xl leading-none">
                  {PRICE_UNKNOWN}
                </p>
                {p.showPastPrice ? (
                  <p className="mt-2.5 text-white">
                    It was advertised at {p.price} {p.priceNote} at the time.
                    That is not a current price.
                  </p>
                ) : null}
              </>
            )}
            <CtaLink
              to="contact"
              event="coaching_enquiry"
              source="shred"
              onClick={() =>
                update({
                  message: enquiry.message.includes(note)
                    ? enquiry.message
                    : [enquiry.message.trim(), note].filter(Boolean).join("\n"),
                })
              }
              look="light"
              className="mt-6 w-full justify-between"
            >
              {live ? "Enquire about the shred" : "Ask if it is coming back"}
            </CtaLink>
          </div>
        </div>
      </article>
    </Tilt>
  );
}

export function Coaching() {
  return (
    <section
      id="coaching"
      data-stage="coaching"
      tabIndex={-1}
      className="section-y px-gutter relative outline-none"
    >
      <SectionHeading>Find your level. Build your strength.</SectionHeading>
      <div className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-2">
        <div className="tip-up">
          <ProgrammeCard
            {...programmes.online}
            source="online"
            coachingType="Online coaching"
          />
        </div>
        <div className="tip-up">
          <ProgrammeCard
            {...programmes.inPerson}
            source="in-person"
            coachingType="One-to-one personal training"
            extra={
              <p className="border-t border-ink/12 pt-3 leading-snug text-muted">
                At {gym.name}
              </p>
            }
          />
        </div>
      </div>
      <div className="mt-5">
        <ShredCard />
      </div>
      <p className="mt-6 max-w-[80ch] leading-relaxed text-muted">
        These are James’s own coaching services. PureGym membership is arranged
        separately with PureGym and is not included.
      </p>
    </section>
  );
}
