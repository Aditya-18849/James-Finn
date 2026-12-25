import Link from "next/link";
import { CtaLink } from "@/components/ui/Cta";
import { InstagramGlyph } from "@/components/ui/InstagramGlyph";
import { contact, gym, navigation, site } from "@/config/site";
import { FooterWhatsApp, SectionAnchor } from "./FooterLinks";

/** `closing` adds the large sign-off used on the home page. */
export function Footer({ closing = false }: { closing?: boolean }) {
  return (
    <footer
      data-stage="footer"
      className="relative flex flex-col justify-between overflow-x-clip md:data-[closing=true]:min-h-[max(56rem,118svh)]"
      data-closing={closing}
    >
      {closing ? (
        <div className="px-gutter pt-24 md:pt-28">
          <h2 className="display display-xl reveal max-w-[13ch] text-white">
            Your next level starts with a decision.
          </h2>
          <div className="reveal mt-10">
            <CtaLink
              to="contact"
              event="consultation_cta_click"
              source="footer"
            >
              Start your transformation
            </CtaLink>
          </div>
        </div>
      ) : null}

      <div className="px-gutter mt-[clamp(18rem,70vw,24rem)] bg-linear-to-b from-transparent to-black to-25% pt-20 pb-8 md:mt-72 data-[closing=false]:mt-0" data-closing={closing}>
        <div className="grid gap-x-10 gap-y-12 md:grid-cols-[1.5fr_1fr_1.2fr_1.2fr]">
          <div>
            <p className="font-display text-3xl leading-none text-white uppercase">
              {site.name} PT
            </p>
            <p className="mt-3 max-w-[26ch] leading-relaxed text-silver">
              Strength and physique transformation, in {site.city} and online.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="-my-1.5">
              {navigation.map(({ label, id }) => (
                <li key={id}>
                  <SectionAnchor id={id}>{label}</SectionAnchor>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h3 className="font-semibold text-white">Contact James</h3>
            <ul className="mt-2">
              <li>
                <a
                  href={contact.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2.5 text-silver transition-colors hover:text-white"
                >
                  <InstagramGlyph className="size-4.5" />
                  {contact.instagram.handle}
                </a>
              </li>
              <li>
                <FooterWhatsApp />
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white">Trains clients at</h3>
            <p className="mt-3 leading-relaxed text-silver">
              {gym.name}
              <br />
              {gym.address}
            </p>
            <a
              href={gym.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-11 items-center text-silver underline decoration-steel underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              Official PureGym profile
            </a>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-x-8 gap-y-1 text-sm text-silver md:flex-row md:items-center">
          <p className="md:mr-auto">
            © {new Date().getFullYear()} {site.name}. Independent personal
            coaching. PureGym membership is separate.
          </p>
          <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white">
            Privacy policy
          </Link>
          <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-white">
            Terms and conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
