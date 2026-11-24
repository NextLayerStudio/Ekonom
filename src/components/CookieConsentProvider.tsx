"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  COOKIE_CONSENT_STORAGE_KEY,
  type CookieConsentValue,
  readCookieConsent,
  writeCookieConsent,
} from "@/lib/cookie-consent";

type CookieConsentContextType = {
  /** null = ešte nevybral, zobrazíme banner */
  consent: CookieConsentValue | null;
  setConsent: (value: CookieConsentValue) => void;
  /** true po načítaní z localStorage (SSR / prvý paint) */
  ready: boolean;
};

const CookieConsentContext = createContext<CookieConsentContextType | null>(null);

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsentState] = useState<CookieConsentValue | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setConsentState(readCookieConsent());
    setReady(true);

    function onStorage(e: StorageEvent) {
      if (e.key === COOKIE_CONSENT_STORAGE_KEY) {
        setConsentState(readCookieConsent());
      }
    }

    function onCustom() {
      setConsentState(readCookieConsent());
    }

    window.addEventListener("storage", onStorage);
    window.addEventListener("cookie-consent-change", onCustom);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("cookie-consent-change", onCustom);
    };
  }, []);

  const setConsent = useCallback((value: CookieConsentValue) => {
    writeCookieConsent(value);
    setConsentState(value);
  }, []);

  const value = useMemo(
    () => ({ consent, setConsent, ready }),
    [consent, setConsent, ready]
  );

  return (
    <CookieConsentContext.Provider value={value}>
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error("useCookieConsent must be used within CookieConsentProvider");
  }
  return ctx;
}
