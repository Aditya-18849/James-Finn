"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useEnquiry } from "@/components/providers/EnquiryProvider";
import { CtaButton } from "@/components/ui/Cta";
import {
  coachingTypes,
  consultation,
  contact,
  experienceLevels,
  goals,
} from "@/config/site";
import {
  composeEnquiry,
  validateEnquiry,
  whatsappUrl,
  type Enquiry,
  type EnquiryErrors,
} from "@/lib/enquiry";
import { track } from "@/lib/track";

type Status = "idle" | "sending" | "sent" | "failed" | "whatsapp";

const control =
  "w-full min-h-13 rounded-xl bg-white px-4 py-3 text-base text-ink shadow-[inset_0_0_0_1px_#7d8a8b] outline-none transition-shadow duration-200 focus:shadow-[inset_0_0_0_2px_var(--color-teal)] aria-[invalid=true]:shadow-[inset_0_0_0_2px_#a3271c]";

const fieldOrder: (keyof Enquiry)[] = [
  "name",
  "email",
  "whatsapp",
  "goal",
  "coachingType",
  "experience",
  "consent",
];

function Field({
  id,
  label,
  error,
  children,
  className = "",
}: {
  id: string;
  label: ReactNode;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-body">
        {label}
      </label>
      {children}
      <ErrorText id={`${id}-error`}>{error}</ErrorText>
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 text-sm font-semibold text-ink">
      <span aria-hidden className="mr-2 inline-block size-2 rotate-45 bg-ink" />
      {children}
    </p>
  );
}

export function EnquiryForm() {
  const uid = useId();
  const { enquiry, update } = useEnquiry();
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const usesEndpoint = Boolean(contact.enquiryEndpoint);
  const link = whatsappUrl(composeEnquiry(enquiry));

  const set = <K extends keyof Enquiry>(key: K, value: Enquiry[K]) => {
    update({ [key]: value } as Partial<Enquiry>);
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    if (status !== "sending") setStatus("idle");
  };

  const props = (key: keyof Enquiry) => ({
    id: `${uid}-${key}`,
    name: key,
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${uid}-${key}-error` : undefined,
    required: true,
  });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const found = validateEnquiry(enquiry);
    setErrors(found);
    const first = fieldOrder.find((k) => found[k]);
    if (first) {
      form.current
        ?.querySelector<HTMLElement>(`[name="${first}"]`)
        ?.focus();
      return;
    }
    track("coaching_enquiry", { source: "form" });

    if (!usesEndpoint) {
      window.open(link, "_blank", "noopener,noreferrer");
      setStatus("whatsapp");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(contact.enquiryEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(enquiry),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(composeEnquiry(enquiry));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const select = (
    key: "goal" | "coachingType" | "experience",
    label: string,
    options: readonly string[],
  ) => (
    <Field id={`${uid}-${key}`} label={label} error={errors[key]}>
      <span className="relative block">
        <select
          {...props(key)}
          value={enquiry[key]}
          onChange={(e) => set(key, e.target.value)}
          className={`${control} cursor-pointer appearance-none pr-11`}
        >
          <option value="" disabled>
            Choose one
          </option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          strokeWidth={1.75}
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted"
        />
      </span>
    </Field>
  );

  return (
    <form
      ref={form}
      noValidate
      onSubmit={onSubmit}
      aria-label="Coaching enquiry"
      className="panel p-6 md:p-12"
    >
      <h3 className="display display-md text-ink">Tell James about you</h3>
      <div className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2">
        <Field
          id={`${uid}-name`}
          label="Full name"
          error={errors.name}
          className="sm:col-span-2"
        >
          <input
            {...props("name")}
            autoComplete="name"
            maxLength={100}
            value={enquiry.name}
            onChange={(e) => set("name", e.target.value)}
            className={control}
          />
        </Field>
        <Field id={`${uid}-email`} label="Email address" error={errors.email}>
          <input
            {...props("email")}
            type="email"
            autoComplete="email"
            maxLength={200}
            value={enquiry.email}
            onChange={(e) => set("email", e.target.value)}
            className={control}
          />
        </Field>
        <Field
          id={`${uid}-whatsapp`}
          label="WhatsApp number"
          error={errors.whatsapp}
        >
          <input
            {...props("whatsapp")}
            type="tel"
            autoComplete="tel"
            maxLength={24}
            value={enquiry.whatsapp}
            onChange={(e) => set("whatsapp", e.target.value)}
            className={control}
          />
        </Field>
        {select("goal", "Primary fitness goal", goals)}
        {select("coachingType", "Preferred coaching", coachingTypes)}
        {select("experience", "Training experience", experienceLevels)}
        <Field
          id={`${uid}-message`}
          label={
            <>
              Anything else? <span className="text-muted">(optional)</span>
            </>
          }
          className="sm:col-span-2"
        >
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={4}
            maxLength={1000}
            value={enquiry.message}
            onChange={(e) => set("message", e.target.value)}
            className={`${control} resize-y`}
          />
        </Field>
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer gap-4 leading-relaxed text-muted">
          <input
            {...props("consent")}
            type="checkbox"
            checked={enquiry.consent}
            onChange={(e) => set("consent", e.target.checked)}
            className="mt-0.5 size-6 shrink-0 cursor-pointer accent-teal"
          />
          <span>
            I agree that James can contact me about this enquiry using the
            details above. The{" "}
            <Link
              href="/privacy"
              className="text-body underline decoration-muted/50 underline-offset-4 hover:decoration-ink"
            >
              privacy policy
            </Link>{" "}
            explains how they are used.
          </span>
        </label>
        <ErrorText id={`${uid}-consent-error`}>{errors.consent}</ErrorText>
      </div>

      <div className="mt-8">
        <CtaButton
          type="submit"
          disabled={status === "sending"}
          className="w-full justify-between sm:w-auto"
        >
          {status === "sending" ? "Sending enquiry" : consultation.cta}
        </CtaButton>
        <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-muted">
          {usesEndpoint
            ? "This sends an enquiry. James replies to agree a time, and nothing is booked until then."
            : "This opens WhatsApp with your enquiry written out. You press send there. Nothing is booked until James replies and agrees a time."}
        </p>
      </div>

      <div role="status" className="empty:hidden">
        {status === "whatsapp" ? (
          <div className="mt-7 rounded-2xl bg-teal-deep p-6 text-white [--focus:#fff]">
            <p className="font-display font-semibold tracking-tight text-xl leading-none">
              One step left
            </p>
            <p className="mt-2.5 leading-relaxed">
              Your enquiry is ready in WhatsApp. Press send there to reach James.
              If WhatsApp did not open, use one of these.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_enquiry", { source: "form" })}
                className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
              >
                Open WhatsApp
              </a>
              <button
                type="button"
                onClick={copy}
                className="min-h-11 cursor-pointer font-semibold underline underline-offset-4"
              >
                {copied ? "Copied" : "Copy for Instagram"}
              </button>
            </div>
          </div>
        ) : null}
        {status === "sent" ? (
          <div className="mt-7 rounded-2xl bg-teal-deep p-6 text-white [--focus:#fff]">
            <p className="font-display font-semibold tracking-tight text-xl leading-none">
              Enquiry sent
            </p>
            <p className="mt-2.5 leading-relaxed">
              James will reply to agree next steps. Nothing is booked yet.
            </p>
          </div>
        ) : null}
        {status === "failed" ? (
          <div className="mt-7 rounded-2xl bg-teal-deep p-6 text-white [--focus:#fff]">
            <p className="font-display font-semibold tracking-tight text-xl leading-none">
              That did not send
            </p>
            <p className="mt-2.5 leading-relaxed">
              Your details are still in the form. Try again, or{" "}
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline underline-offset-4"
              >
                send it on WhatsApp
              </a>
              .
            </p>
          </div>
        ) : null}
      </div>
    </form>
  );
}
