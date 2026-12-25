import type { ReactNode } from "react";

/** Section heading with its supporting line. */
export function SectionHeading({
  children,
  lead,
  size = "display-xl",
  className = "",
}: {
  children: ReactNode;
  lead?: ReactNode;
  size?: "display-xl" | "display-lg";
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className={`display ${size} reveal text-white`}>{children}</h2>
      {lead ? (
        <p className="reveal mt-7 max-w-[52ch] text-lg leading-relaxed text-pretty text-silver md:text-xl md:leading-relaxed">
          {lead}
        </p>
      ) : null}
    </div>
  );
}
