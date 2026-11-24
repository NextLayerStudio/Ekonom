/**
 * Ukladáme voľbu cookies v localStorage. Nevyhnutné fungovanie webu nezávisí od tejto voľby.
 */
export const COOKIE_CONSENT_STORAGE_KEY = "happygold-cookie-consent";

export type CookieConsentValue = "accepted" | "rejected";

/** Migrácia staršej hodnoty „Rozumiem“ (neplatí ako finálny súhlas — zobrazíme banner znova) */
export function normalizeStoredConsent(raw: string | null): CookieConsentValue | null {
  if (raw === "accepted" || raw === "rejected") return raw;
  return null;
}

export function readCookieConsent(): CookieConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    return normalizeStoredConsent(raw);
  } catch {
    return null;
  }
}

export function writeCookieConsent(value: CookieConsentValue) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, value);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent("cookie-consent-change", { detail: value }));
}

export function clearCookieConsent() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent("cookie-consent-change", { detail: null }));
}
