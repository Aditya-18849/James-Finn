"use client";

import Image from "next/image";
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
          className="border-t border-white/12 py-3 leading-snug text-offwhite"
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
  image,
  source,
  coachingType,
  extra,
}: {
  title: string;
  description: string;
  features: string[];
  price: string | null;
  cta: string;
  image: string;
  source: string;
  coachingType: CoachingType;
  extra?: ReactNode;
}) {
  const { update } = useEnquiry();
  return (
    <Tilt className="group/card h-full">
      <article className="panel flex h-full flex-col">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 46vw, 92vw"
            className="object-cover transition-[scale] duration-1000 ease-lift group-hover/card:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-graphite via-graphite/10 to-transparent" />
        </div>
        <div className="flex grow flex-col p-6 pt-2 md:p-10 md:pt-2">
          <h3 className="display text-[clamp(2.6rem,4.6vw,4.75rem)] text-white">
            {title}
          </h3>
          <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-pretty text-silver">
            {description}
          </p>
          <Features items={features} className="mt-8" />
          {extra}
          <div className="mt-auto pt-9">
            <p className="font-display text-3xl leading-none text-white uppercase">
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
    <Tilt strength={2.5} className="group/card">
      <article className="relative grid overflow-hidden bg-offwhite text-black lg:grid-cols-[1.25fr_1fr]">
        <div className="relative flex min-h-[24rem] flex-col justify-between p-6 md:p-10">
          <p className="max-w-[44ch] text-lg leading-snug font-semibold">
            {live
              ? `Open for enquiries. ${p.duration}, one-to-one.`
              : "Past New Year programme. Not currently on offer."}
          </p>
          <h3 className="display mt-14 text-[clamp(4.5rem,13vw,12.5rem)] leading-[0.78] lg:text-[clamp(6rem,11.6vw,12.5rem)]">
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
              <li key={f} className="border-t border-black/20 py-3 leading-snug">
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-8">
            {live ? (
              <p className="font-display text-5xl leading-none uppercase">
                {p.price} <span className="text-2xl">{p.priceNote}</span>
              </p>
            ) : (
              <>
                <p className="font-display text-3xl leading-none uppercase">
                  {PRICE_UNKNOWN}
                </p>
                {p.showPastPrice ? (
                  <p className="mt-2.5 text-[#333]">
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
              className="mt-6 bg-black! text-white! hover:bg-steel! w-full justify-between"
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
            image="/stills/coaching-online.webp"
            source="online"
            coachingType="Online coaching"
          />
        </div>
        <div className="tip-up">
          <ProgrammeCard
            {...programmes.inPerson}
            image="/stills/coaching-inperson.webp"
            source="in-person"
            coachingType="One-to-one personal training"
            extra={
              <p className="border-t border-white/12 pt-3 leading-snug text-silver">
                At {gym.name}
              </p>
            }
          />
        </div>
      </div>
      <div className="mt-5">
        <ShredCard />
      </div>
      <p className="mt-6 max-w-[80ch] leading-relaxed text-silver">
        These are James’s own coaching services. PureGym membership is arranged
        separately with PureGym and is not included.
      </p>
    </section>
  );
}
