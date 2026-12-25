import { contact } from "@/config/site";

export type Enquiry = {
  name: string;
  email: string;
  whatsapp: string;
  goal: string;
  coachingType: string;
  experience: string;
  message: string;
  consent: boolean;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const emptyEnquiry: Enquiry = {
  name: "",
  email: "",
  whatsapp: "",
  goal: "",
  coachingType: "",
  experience: "",
  message: "",
  consent: false,
};

export function validateEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (e.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email.trim()))
    errors.email = "Enter an email address, such as name@example.com.";
  const digits = e.whatsapp.replace(/\D/g, "");
  if (
    !/^\+?[\d\s().-]+$/.test(e.whatsapp.trim()) ||
    digits.length < 10 ||
    digits.length > 15
  )
    errors.whatsapp = "Enter a phone number with 10 to 15 digits.";
  if (!e.goal) errors.goal = "Choose your main goal.";
  if (!e.coachingType) errors.coachingType = "Choose a type of coaching.";
  if (!e.experience) errors.experience = "Choose your training experience.";
  if (!e.consent)
    errors.consent = "Tick the box so James has permission to reply.";
  return errors;
}

export function composeEnquiry(e: Enquiry): string {
  return [
    "Hi James, I'd like to ask about coaching.",
    "",
    `Name: ${e.name.trim()}`,
    `Email: ${e.email.trim()}`,
    `WhatsApp: ${e.whatsapp.trim()}`,
    `Goal: ${e.goal}`,
    `Coaching: ${e.coachingType}`,
    `Experience: ${e.experience}`,
    ...(e.message.trim() ? ["", e.message.trim()] : []),
  ].join("\n");
}

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${contact.whatsapp.international}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
