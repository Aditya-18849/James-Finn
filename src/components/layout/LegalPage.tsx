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
        <h1 className="display display-lg text-white">{title}</h1>
        <p className="mt-6 text-silver">
          Last updated {updated}. Draft for James to review before launch.
        </p>
        <div className="mt-14 max-w-[68ch] leading-relaxed text-offwhite [&_a]:underline [&_a]:decoration-silver/60 [&_a]:underline-offset-4 [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:leading-none [&_h2]:text-white [&_h2]:uppercase [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
