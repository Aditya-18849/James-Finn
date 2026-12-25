import Image from "next/image";
import { Footer } from "@/components/layout/Footer";
import { LoadBar } from "@/components/layout/LoadBar";
import { SceneRoot } from "@/components/scene/SceneRoot";
import { About } from "@/components/sections/About";
import { Bmi } from "@/components/sections/Bmi";
import { Coaching } from "@/components/sections/Coaching";
import { Consultation } from "@/components/sections/Consultation";
import { Creed } from "@/components/sections/Creed";
import { Hero } from "@/components/sections/Hero";
import { Quiz } from "@/components/sections/Quiz";
import { Transformations } from "@/components/sections/Transformations";
import { WordBand } from "@/components/sections/WordBand";
import { contact, gym, photos, site } from "@/config/site";

/** Only facts confirmed by the brief or the PureGym profile. */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  sameAs: [contact.instagram.url, gym.profileUrl],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Loughborough University",
  },
  knowsAbout: [
    "Strength and conditioning",
    "Powerlifting",
    "Bodybuilding",
    "Weight loss",
  ],
  workLocation: {
    "@type": "Place",
    name: gym.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Unit 4B, Clough Road Retail Park",
      addressLocality: "Hull",
      postalCode: "HU6 7PT",
      addressCountry: "GB",
    },
  },
  ...(contact.whatsapp.confirmed
    ? { telephone: `+${contact.whatsapp.international}` }
    : {}),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      {photos.hero ? (
        <div className="absolute inset-y-0 right-0 z-0 h-svh w-full mask-[linear-gradient(to_right,transparent,black_45%)] md:w-3/5">
          <Image
            src={photos.hero.src}
            alt={photos.hero.alt}
            fill
            preload
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover object-top grayscale"
          />
        </div>
      ) : null}
      <SceneRoot />
      <LoadBar />
      {/* The clip stops anything sliding in from the side widening the page on phones. */}
      <main id="main" className="relative z-10 overflow-x-clip">
        <Hero />
        <Creed />
        <Transformations />
        <Bmi />
        <Quiz />
        <Consultation />
        <WordBand />
        <Coaching />
        <About />
      </main>
      <div className="relative z-10">
        <Footer closing />
      </div>
    </>
  );
}
