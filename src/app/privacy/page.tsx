import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { contact } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How James Finn PT uses the details you share when you enquire about coaching.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const usesEndpoint = Boolean(contact.enquiryEndpoint);
  return (
    <LegalPage title="Privacy policy" updated="25 December 2026">
      <p>
        This site belongs to James Finn, a personal trainer and online coach in
        Hull. He is responsible for the personal details you send him through it.
      </p>

      <h2>What you share</h2>
      <p>
        If you fill in the enquiry form, you give your name, email address,
        WhatsApp number, fitness goal, preferred coaching, training experience
        and anything you add in the message box. Please leave out medical
        details at this stage.
      </p>

      <h2>Where it goes</h2>
      {usesEndpoint ? (
        <p>
          The form sends your enquiry to James through a form delivery service.
          This website does not keep its own copy.
        </p>
      ) : (
        <p>
          The form opens WhatsApp with your enquiry written out, and nothing is
          sent until you press send there. This website does not keep a copy.
          WhatsApp handles the message under its own{" "}
          <a
            href="https://www.whatsapp.com/legal/privacy-policy-eea"
            target="_blank"
            rel="noopener noreferrer"
          >
            privacy policy
          </a>
          .
        </p>
      )}

      <h2>How it is used</h2>
      <p>
        James uses your details to reply to your enquiry and discuss coaching.
        He relies on the consent you give in the form. You can withdraw it at
        any time by telling him.
      </p>

      <h2>The calculator and quiz</h2>
      <ul>
        <li>
          BMI figures stay on your device and are gone when you leave the page.
        </li>
        <li>
          Quiz answers are kept in this browser tab so a refresh does not lose
          them. They are only shared if you add them to the enquiry form and send
          it.
        </li>
      </ul>

      <h2>Cookies and analytics</h2>
      <p>
        This site sets no cookies and runs no analytics or advertising tracking.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask James to show you, correct or delete the details he holds
        about you. Message him on{" "}
        <a
          href={contact.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram
        </a>
        . If you are unhappy with how your details are handled, you can complain
        to the{" "}
        <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">
          Information Commissioner’s Office
        </a>
        .
      </p>
    </LegalPage>
  );
}
