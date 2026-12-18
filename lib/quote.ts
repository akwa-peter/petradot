import { CONTACT } from "./data";

/**
 * The site is a static export, so quote requests are handed to the visitor's
 * mail client as a pre-filled email rather than posted to a server.
 */
export function sendQuoteRequest(subject: string, fields: Record<string, string>) {
  const body = Object.entries(fields)
    .filter(([, value]) => value.trim() !== "")
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}
