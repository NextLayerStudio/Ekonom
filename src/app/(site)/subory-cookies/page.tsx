import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CookieSettingsSection } from "@/components/CookieSettingsSection";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Súbory cookies",
  description:
    "Informácie o používaní súborov cookies na webe Happy Gold.",
};

export default function CookiesPage() {
  return (
    <article className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <span className="mb-3 inline-block text-xs uppercase tracking-[0.25em] text-muted">
          Cookies
        </span>
        <h1 className="text-4xl leading-tight md:text-5xl">
          Súbory cookies
        </h1>
        <p className="mt-4 text-muted">
          Posledná aktualizácia: {new Date().toLocaleDateString("sk-SK")}
        </p>

        <div className="prose prose-neutral mt-10 max-w-none prose-p:text-muted prose-headings:font-serif prose-headings:text-ink prose-a:text-ink">
          <p>
            Táto stránka popisuje, ako webová stránka{" "}
            <strong>{site.name}</strong> používa súbory cookies a podobné
            technológie.
          </p>

          <h2>Čo sú cookies</h2>
          <p>
            Cookies sú malé textové súbory, ktoré sa ukladajú do vášho
            prehliadača pri návšteve webovej stránky. Umožňujú stránke
            rozpoznať vaše zariadenie a zapamätať si niektoré voľby alebo
            stav (napr. prihlásenie).
          </p>

          <h2>Aké cookies používame</h2>
          <h3>Nevyhnutné cookies</h3>
          <p>
            Tieto cookies sú potrebné na základné fungovanie webu — napr.
            zapamätanie súhlasu s touto informáciou (cez lokálne úložisko v
            prehliadači), zabezpečenie formulárov alebo administrácie.
            Bez nich by niektoré funkcie nefungovali správne.
          </p>
          <h3>Analytické a marketingové cookies</h3>
          <p>
            Momentálne nenasadzujeme analytické ani reklamné nástroje, ktoré
            by vyžadovali váš súhlas. Ak ich neskôr pridáme, pred
            aktiváciou vás požiadame o súhlas a túto stránku aktualizujeme.
          </p>

          <h2>Ako spravovať cookies</h2>
          <p>
            Cookies môžete vymazať alebo blokovať v nastaveniach svojho
            prehliadača. Postup sa líši podľa prehliadača — nájdete ho v
            sekcii súkromia alebo pokročilých nastaveniach.
          </p>
          <p>
            Voľbu súhlasu s voliteľnými cookies ukladáme v lokálnom úložisku
            prehliadača (localStorage), aby sme vás pri ďalšej návšteve
            neobťažovali. Nevyhnutné cookies a zabezpečenie webu túto voľbu
            nevyžadujú.
          </p>

          <CookieSettingsSection />

          <h2>Kontakt</h2>
          <p>
            Otázky ohľadom cookies môžete poslať na{" "}
            <a href={site.emailHref}>{site.email}</a>.
          </p>

          <p className="not-prose mt-10 text-sm">
            <Link
              href="/ochrana-osobnych-udajov"
              className="text-ink underline underline-offset-2"
            >
              Ochrana osobných údajov
            </Link>
          </p>
        </div>
      </Container>
    </article>
  );
}
