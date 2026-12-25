import type { ReactNode } from "react";
import { Footer } from "./Footer";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <main
        id="main"
        className="px-gutter mx-auto max-w-[62rem] pt-40 pb-24 md:pt-52"
      >
        <h1 className="display display-lg text-ink">{title}</h1>
        <p className="mt-6 text-muted">
          Last updated {updated}. Draft for James to review before launch.
        </p>
        <div className="mt-14 max-w-[68ch] leading-relaxed text-body [&_a]:underline [&_a]:decoration-muted/60 [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:leading-tight [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-ink [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
