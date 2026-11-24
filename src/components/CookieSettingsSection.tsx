"use client";

import { Button } from "@/components/ui/Button";
import { useCookieConsent } from "@/components/CookieConsentProvider";
import { clearCookieConsent } from "@/lib/cookie-consent";

export function CookieSettingsSection() {
  const { consent, setConsent, ready } = useCookieConsent();

  function resetChoice() {
    clearCookieConsent();
  }

  if (!ready) {
    return (
      <section className="not-prose mt-12 rounded-2xl border border-line bg-white p-6">
        <p className="text-sm text-muted">Načítavam nastavenia…</p>
      </section>
    );
  }

  return (
    <section className="not-prose mt-12 rounded-2xl border border-line bg-white p-6 md:p-8">
      <h2 className="text-xl font-serif text-ink">Vaše nastavenie</h2>
      <p className="mt-2 text-sm text-muted">
        {consent === null && "Zatiaľ ste nevybrali. Použite banner v dolnej časti stránky."}
        {consent === "accepted" &&
          "Zvolili ste: prijať aj voliteľné cookies (pri ich nasadení sa zapnú)."}
        {consent === "rejected" &&
          "Zvolili ste: odmietnuť voliteľné cookies. Nevyhnutné fungovanie webu ostáva zachované."}
      </p>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Button type="button" onClick={() => setConsent("accepted")} className="sm:px-6">
          Prijať všetko
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => setConsent("rejected")}
          className="sm:px-6"
        >
          Odmietnuť
        </Button>
        <Button type="button" variant="ghost" onClick={resetChoice}>
          Znovu zobraziť banner
        </Button>
      </div>
    </section>
  );
}
