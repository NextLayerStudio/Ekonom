"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useCookieConsent } from "@/components/CookieConsentProvider";

export function CookieConsent() {
  const { consent, setConsent, ready } = useCookieConsent();

  if (!ready || consent !== null) return null;

  function accept() {
    setConsent("accepted");
  }

  function reject() {
    setConsent("rejected");
  }

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-desc"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-line bg-cream p-4 shadow-[0_-8px_32px_-8px_rgba(0,0,0,0.12)] md:p-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="min-w-0 text-sm leading-relaxed text-ink">
          <p id="cookie-consent-title" className="font-semibold">
            Súbory cookies
          </p>
          <p id="cookie-consent-desc" className="mt-1 text-muted">
            Nevyhnutné súbory sú potrebné na fungovanie stránky. Môžete súhlasiť
            aj s voliteľnými (napr. štatistika), alebo ich odmietnuť. Podrobnosti
            nájdete na stránke{" "}
            <Link
              href="/subory-cookies"
              className="text-ink underline underline-offset-2 hover:text-muted"
            >
              Súbory cookies
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
          <Button
            type="button"
            variant="outline"
            onClick={reject}
            className="w-full sm:w-auto"
          >
            Odmietnuť
          </Button>
          <Button type="button" onClick={accept} className="w-full sm:px-8">
            Prijať všetko
          </Button>
        </div>
      </div>
    </div>
  );
}
