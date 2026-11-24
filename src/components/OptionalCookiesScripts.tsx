"use client";

/**
 * Voliteľné skripty (analytics, remarketing) — spúšťajú sa len po súhlase.
 * Po pridaní GA / Plausible sem vložte <Script> s podmienkou consent === "accepted".
 */
import { useCookieConsent } from "@/components/CookieConsentProvider";

export function OptionalCookiesScripts() {
  const { consent } = useCookieConsent();

  if (consent !== "accepted") {
    return null;
  }

  return null;
}
