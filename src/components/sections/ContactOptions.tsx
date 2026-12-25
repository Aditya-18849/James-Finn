"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { InstagramGlyph } from "@/components/ui/InstagramGlyph";
import { consultation, contact, gym } from "@/config/site";
import { whatsappUrl } from "@/lib/enquiry";
import { track } from "@/lib/track";

function Option({
  href,
  icon,
  title,
  detail,
  onClick,
}: {
  href: string;
  icon: ReactNode;
  title: string;
  detail: ReactNode;
  onClick: () => void;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="group flex items-center gap-5 rounded-2xl bg-card p-5 transition-colors duration-300 hover:bg-teal hover:text-white md:p-6"
    >
      <span className="shrink-0">{icon}</span>
      <span className="grow">
        <span className="block font-display font-semibold tracking-tight text-xl leading-none text-ink group-hover:text-white">
          {title}
        </span>
        <span className="mt-1.5 block text-muted group-hover:text-white">
          {detail}
        </span>
      </span>
      <ArrowUpRight
        aria-hidden
        strokeWidth={1.75}
        className="size-5 shrink-0 transition-transform duration-500 ease-lift group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

export function ContactOptions() {
  return (
    <div>
      <h3 className="display display-md text-ink">Rather just message?</h3>
      <div className="mt-6 grid gap-2.5">
        <Option
          href={whatsappUrl("Hi James, I'd like to ask about coaching.")}
          icon={<MessageCircle aria-hidden strokeWidth={1.5} className="size-7" />}
          title="WhatsApp"
          detail={
            <>
              {contact.whatsapp.display}
              {contact.whatsapp.confirmed ? null : (
                <span className="block text-sm">
                  Number awaiting confirmation from James
                </span>
              )}
            </>
          }
          onClick={() => track("whatsapp_enquiry", { source: "contact" })}
        />
        <Option
          href={contact.instagram.url}
          icon={<InstagramGlyph className="size-7" />}
          title="Instagram DM"
          detail={contact.instagram.handle}
          onClick={() => track("instagram_enquiry", { source: "contact" })}
        />
      </div>

      <h3 className="mt-12 text-lg font-semibold text-ink">
        Introductory session or consultation?
      </h3>
      <dl className="mt-4 grid gap-5 leading-relaxed text-muted">
        <div>
          <dt className="text-body">Introductory session</dt>
          <dd className="mt-1">
            A first training session with James in person at {gym.name}.{" "}
            {consultation.introSessionConfirmed ? (
              "Your first one is free."
            ) : (
              <>
                His{" "}
                <a
                  href={gym.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-body underline decoration-muted/50 underline-offset-4 hover:decoration-ink"
                >
                  PureGym profile
                </a>{" "}
                lists a first session free, so ask him what is available.
              </>
            )}
          </dd>
        </div>
        <div>
          <dt className="text-body">Online coaching consultation</dt>
          <dd className="mt-1">
            A conversation about your goals and whether online coaching suits
            you. It is not a training session.
          </dd>
        </div>
      </dl>
      <p className="mt-5 leading-relaxed text-muted">
        Nothing is booked until James confirms a time with you.
      </p>
    </div>
  );
}
