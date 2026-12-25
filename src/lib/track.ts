export type ConversionEvent =
  | "consultation_cta_click"
  | "whatsapp_enquiry"
  | "instagram_enquiry"
  | "coaching_enquiry"
  | "quiz_complete";

/**
 * Fires a browser event and nothing else. No analytics are installed, no
 * cookies are set and no personal details are included. To measure
 * conversions later, listen for "jf:conversion" after the visitor consents.
 */
export function track(event: ConversionEvent, detail?: { source?: string }) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("jf:conversion", { detail: { event, ...detail } }),
  );
}
