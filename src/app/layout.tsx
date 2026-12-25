import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { EnquiryProvider } from "@/components/providers/EnquiryProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { site } from "@/config/site";
import "./globals.css";

const grotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
});

const title = "James Finn | Personal Trainer in Hull & Online Fitness Coach";
const description =
  "Personal training in Hull and online coaching with James Finn. Structured strength and physique coaching, nutrition guidance and weekly accountability.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | James Finn PT" },
  description,
  applicationName: "James Finn PT",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: "James Finn PT",
    title,
    description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "James Finn, personal trainer and online coach. Build strength. Become stronger.",
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#e6eae9",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      className={`${grotesk.variable} antialiased`}
    >
      <body className="font-sans">
        <a
          href="#main"
          className="fixed top-3 left-3 z-60 -translate-y-24 rounded-full bg-ink px-5 py-3 font-semibold text-paper focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <EnquiryProvider>
          <Header />
          {children}
        </EnquiryProvider>
      </body>
    </html>
  );
}
