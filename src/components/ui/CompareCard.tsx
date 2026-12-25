"use client";

import { Maximize2, X } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { lockScroll } from "@/components/providers/SmoothScroll";
import { CompareSlider, type CompareImage } from "./CompareSlider";

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-black/80 px-3 py-1.5 text-sm text-white">
      {children}
    </span>
  );
}

/** Comparison slider with its caption and a full-screen view. */
export function CompareCard({
  title,
  before,
  after,
  beforeLabel,
  afterLabel,
  imageClassName = "",
  badge,
  children,
}: {
  title: string;
  before: CompareImage;
  after: CompareImage;
  beforeLabel: string;
  afterLabel: string;
  imageClassName?: string;
  /** Short label kept on the picture, for example "Demo photo" */
  badge?: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const slider = {
    before,
    after,
    beforeLabel,
    afterLabel,
    name: `Compare ${beforeLabel.toLowerCase()} with ${afterLabel.toLowerCase()}`,
  };

  return (
    <article>
      <div className="relative">
        <CompareSlider
          {...slider}
          sizes="(min-width: 768px) 52vw, 92vw"
          className={`rounded-3xl ${imageClassName}`}
        />
        {badge ? <Badge>{badge}</Badge> : null}
        <button
          type="button"
          aria-label={`View ${title} full screen`}
          onClick={() => {
            setOpen(true);
            lockScroll(true);
            dialog.current?.showModal();
          }}
          className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-black/75 text-white transition-colors hover:bg-white hover:text-black"
        >
          <Maximize2 aria-hidden strokeWidth={1.75} className="size-5" />
        </button>
      </div>
      {children}

      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => {
          setOpen(false);
          lockScroll(false);
        }}
        className="m-auto h-dvh max-h-none w-full max-w-none bg-transparent p-4 text-white [--focus:#fff] md:p-10"
      >
        {open ? (
          <div className="flex h-full flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-2xl leading-none font-bold tracking-tight">
                {title}
              </p>
              <button
                type="button"
                aria-label="Close full screen view"
                onClick={() => dialog.current?.close()}
                className="grid size-11 cursor-pointer place-items-center rounded-full bg-white text-black"
              >
                <X aria-hidden strokeWidth={1.75} className="size-5" />
              </button>
            </div>
            {/* Keeps the whole photo in view on tall phones and wide screens. */}
            <div className="relative m-auto aspect-3/2 w-[min(100%,calc((100dvh-9rem)*1.5))] max-md:-mx-4 max-md:w-[min(100vw,calc((100dvh-7rem)*1.5))] max-md:self-center">
              <CompareSlider
                {...slider}
                intro={false}
                sizes="100vw"
                className="size-full"
              />
              {badge ? <Badge>{badge}</Badge> : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </article>
  );
}
