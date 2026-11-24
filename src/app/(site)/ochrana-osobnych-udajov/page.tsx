import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Ochrana osobných údajov",
  description:
    "Zásady spracúvania osobných údajov a informácie o cookies na webe Happy Gold.",
};

function Placeholder({ children }: { children: React.ReactNode }) {
  return <span className="text-muted italic">{children}</span>;
}

export default function PrivacyPage() {
  return (
    <article className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <span className="mb-3 inline-block text-xs uppercase tracking-[0.25em] text-muted">
          GDPR
        </span>
        <h1 className="text-4xl leading-tight md:text-5xl">
          Ochrana osobných údajov
        </h1>
        <p className="mt-4 text-muted">
          Posledná aktualizácia: {new Date().toLocaleDateString("sk-SK")}
        </p>

        <div className="prose prose-neutral mt-10 max-w-none prose-p:text-muted prose-headings:font-serif prose-headings:text-ink prose-a:text-ink">
          <h2>1. Prevádzkovateľ</h2>
          <p>
            Prevádzkovateľom osobných údajov je{" "}
            {site.company.legalName ? (
              site.company.legalName
            ) : (
              <Placeholder>obchodné meno spoločnosti doplníme</Placeholder>
            )}
            , IČO: {site.ico}
            {site.company.dic ? `, DIČ: ${site.company.dic}` : ""}
            , so sídlom {site.address}
            . Kontakt:{" "}
            <a href={site.emailHref}>{site.email}</a>, tel.{" "}
            <a href={site.phoneHref}>{site.phone}</a>.
          </p>

          <h2>2. Aké údaje spracúvame</h2>
          <ul>
            <li>
              <strong>Kontaktný formulár:</strong> meno, e-mail, telefón (ak ho
              uvediete), text správy.
            </li>
            <li>
              <strong>Technické údaje:</strong> IP adresa, typ prehliadača,
              cookies nevyhnutné na prevádzku webu.
            </li>
            <li>
              <strong>Newsletter / blog:</strong> len ak túto službu neskôr
              zavedieme — v tom prípade tieto zásady doplníme.
            </li>
          </ul>

          <h2>3. Účel a právny základ</h2>
          <p>
            Údaje z formulára spracúvame za účelom odpovede na vašu správu a
            prípadné nadviazanie spolupráce — právny základ je{" "}
            <strong>váš súhlas</strong> (čl. 6 ods. 1 písm. a) GDPR) a/alebo{" "}
            <strong>oprávnený záujem</strong> prevádzkovateľa na komunikáciu s
            záujemcami o služby (čl. 6 ods. 1 písm. f) GDPR).
          </p>

          <h2>4. Doba uchovávania</h2>
          <p>
            Správy z kontaktného formulára uchovávame po dobu nevyhnutnú na
            vybavenie dopytu a prípadnú následnú spoluprácu, spravidla najviac{" "}
            <strong>3 roky</strong> od poslednej komunikácie, ak zákon nevyžaduje
            dlhšiu lehotu (napr. účtovné a daňové doklady).
          </p>

          <h2>5. Príjemcovia a prenosy</h2>
          <p>
            Údaje môžu spracúvať poskytovatelia hostingu a e-mailovej
            infraštruktúry (napr. Vercel, Resend) v rámci EÚ / so štandardnými
            zmluvnými doložkami. Údaje nepredávame tretím stranám na marketing.
          </p>

          <h2>6. Vaše práva</h2>
          <p>Máte právo na prístup, opravu, vymazanie, obmedzenie spracúvania,
            námietku a prenosnosť údajov, ako aj právo podať sťažnosť na{" "}
            <a
              href="https://dataprotection.gov.sk"
              target="_blank"
              rel="noopener noreferrer"
            >
              Úrad na ochranu osobných údajov SR
            </a>
            . Žiadosť pošlite na{" "}
            <a href={site.emailHref}>{site.email}</a>.
          </p>

          <h2>7. Cookies</h2>
          <p>
            Web používa nevyhnutné cookies (napr. zapamätanie súhlasu s
            cookies, prihlásenie do administrácie). Analytické cookies
            použijeme až po vašom súhlase — v takom prípade tento dokument
            aktualizujeme.
          </p>

          <h2>8. Zmeny zásad</h2>
          <p>
            Tieto zásady môžeme občas upraviť. Aktuálna verzia je vždy na tejto
            stránke.
          </p>
        </div>

        <p className="mt-12 text-sm text-muted">
          <Link href="/kontakt" className="text-ink underline underline-offset-2">
            Späť na kontakt
          </Link>
        </p>
      </Container>
    </article>
  );
}
