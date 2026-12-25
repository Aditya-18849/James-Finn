import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { gym } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: "The terms for using the James Finn PT website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms and conditions" updated="25 December 2026">
      <p>
        These terms cover this website. Coaching has its own agreement, which
        James will go through with you before you start.
      </p>

      <h2>Enquiries are not bookings</h2>
      <p>
        Sending an enquiry does not book a session or start a coaching
        agreement. A booking exists only once James confirms it with you.
      </p>

      <h2>Prices and offers</h2>
      <p>
        Ask James for current prices. Past promotions are shown for information
        and are labelled as past. They are not open offers.
      </p>

      <h2>General information, not medical advice</h2>
      <p>
        The BMI calculator, quiz and other content give general information for
        adults. They do not replace advice from a doctor or other health
        professional. Speak to your GP before starting a new programme if you
        have a health condition, an injury, or are pregnant.
      </p>

      <h2>Results</h2>
      <p>
        Progress depends on many things, including your starting point, your
        health and how consistently you train. No particular result is
        guaranteed.
      </p>

      <h2>PureGym</h2>
      <p>
        James trains clients at {gym.name}. This is his own website and is not
        run by PureGym. Gym membership is arranged separately with PureGym and
        is not included in his coaching.
      </p>

      <h2>Links</h2>
      <p>
        This site links to Instagram, WhatsApp and PureGym. Those services have
        their own terms and policies.
      </p>
    </LegalPage>
  );
}
