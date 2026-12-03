import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ContactSection } from "@/components/ContactSection";
import { inter } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Cenník",
  description:
    "Mesačný paušál od 80 € alebo individuálny plán podľa potrieb Vašej spoločnosti. Bez skrytých poplatkov.",
};

const included = [
  "E-faktúra",
  "50 účtovných položiek mesačne",
  "DPPO (daň z príjmov právnických osôb)",
  "DMV (daň z motorových vozidiel)",
  "Bez skrytých poplatkov po spracovaní daňového priznania",
];

const itemCounts = [50, 75, 100, 150, 200];

const packages = [
  {
    name: "Základný paušál",
    scope: "DPPO, DzDIV, DMV",
    prices: [80, 100, 120, 160, 200],
  },
  {
    name: "Základný paušál + zamestnávateľ",
    scope: "DPPO, DzDIV, DMV, DZČ",
    prices: [90, 110, 130, 170, 210],
  },
  {
    name: "Základný paušál + mesačný platca DPH",
    scope: "DPPO, DzDIV, DMV, DPHM",
    prices: [110, 130, 150, 190, 230],
  },
  {
    name: "Základný paušál + mesačný platca DPH a zamestnávateľ",
    scope: "DPPO, DzDIV, DMV, DPHM, DZČ",
    prices: [120, 140, 160, 200, 240],
  },
];

const extras = [
  {
    title: "Spracovanie miezd a odvodov",
    rows: [
      {
        label: "Spracovanie mzdy pracovníka TPP / VPP / dohoda",
        unit: "ks / mes",
        price: "10 €",
      },
    ],
  },
  {
    title: "Spracovanie evidencie majetku",
    rows: [
      { label: "Do 5 ks HM a NM", unit: "mes", price: "15 €" },
      { label: "Do 10 ks HM a NM", unit: "mes", price: "25 €" },
    ],
  },
  {
    title: "Spracovanie výstupov — dane",
    rows: [
      {
        label: "DP FO — paušálne náklady",
        unit: "ks",
        price: "50 – 70 €",
      },
      { label: "DP FO — závislá činnosť", unit: "ks", price: "30 €" },
      {
        label: "DP FO — závislá činnosť zo zahraničia",
        unit: "ks",
        price: "100 €",
      },
    ],
  },
];

const abbreviations = [
  ["DPPO", "daň z príjmov právnických osôb"],
  ["DzDIV", "daň z dividend"],
  ["DMV", "daň z motorových vozidiel"],
  ["DZČ", "daň zo závislej činnosti"],
  ["DPHM", "DPH — mesačný platca"],
  ["DP FO", "daňové priznanie fyzickej osoby"],
  ["HM / NM", "hmotný / nehmotný majetok"],
];

const individualPoints = [
  "Balíček služieb podľa potrieb Vašej firmy",
  "Platíte len za to, čo skutočne potrebujete",
  "S rastúcim počtom položiek platíte za každú menej",
  "Osobné stretnutie a návrh riešenia na mieru",
];

export default function PricingPage() {
  return (
    <>
      <section className="py-16 md:py-24">
        <Container>
          <span className="mb-3 inline-block text-xs uppercase tracking-[0.25em] text-muted">
            Cenník
          </span>
          <h1 className="max-w-3xl text-4xl leading-[1.1] md:text-6xl">
            Transparentné ceny{" "}
            <span className="bg-brand px-2">bez prekvapení</span>
          </h1>
          <p
            className={`${inter.className} mt-6 max-w-2xl text-lg leading-relaxed text-muted`}
          >
            Vyberte si základný paušál, alebo individuálny plán prispôsobený
            konkrétnej firme.
          </p>
        </Container>
      </section>

      <section className="border-t border-line pb-20 md:pb-28">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
            {/* Základný paušál */}
            <article className="flex flex-col rounded-3xl border border-line bg-white p-8 shadow-[0_4px_24px_-12px_rgba(0,0,0,0.08)] md:p-10">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                Základný mesačný paušál
              </p>
              <div className="mt-4 flex flex-wrap items-end gap-2">
                <span className="text-5xl leading-none md:text-6xl">80 €</span>
                <span className="pb-1 text-lg text-muted">/ mesiac</span>
              </div>
              <p className={`${inter.className} mt-4 text-base text-muted`}>
                Ideálne na začiatok — jasná cena, bez skrytých doplatkov po
                spracovaní daňového priznania.
              </p>

              <div className="my-8 h-px bg-line" />

              <h2 className="text-xl">Čo zahŕňa</h2>
              <ul className="mt-5 flex-1 space-y-3">
                {included.map((item) => (
                  <li key={item} className="flex gap-3 text-ink">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    <span className={`${inter.className} leading-relaxed`}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <ButtonLink
                href="/kontakt"
                className="mt-10 w-full px-8 py-3.5 font-semibold"
              >
                Nezáväzná konzultácia
              </ButtonLink>
            </article>

            {/* Individuálny plán */}
            <article className="relative flex flex-col rounded-3xl border-2 border-ink bg-white p-8 shadow-[0_4px_24px_-12px_rgba(0,0,0,0.08)] md:p-10">
              <span className="absolute -top-3 left-8 rounded-full bg-brand px-4 py-1 text-xs font-semibold uppercase tracking-wide text-ink">
                Pre konkrétnu firmu
              </span>
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                Individuálny plán
              </p>
              <div className="mt-4">
                <span className="text-4xl leading-tight md:text-5xl">
                  Na mieru
                </span>
              </div>
              <p className={`${inter.className} mt-4 text-base leading-relaxed text-ink`}>
                Podľa potrieb Vašej spoločnosti určíme vhodný balíček služieb —
                nebudete platiť za to, čo nepotrebujete a zároveň s rastúcim
                počtom položiek budete platiť za každú účtovnú položku menej.
              </p>

              <div className="my-8 h-px bg-line" />

              <h2 className="text-xl">Čo získate</h2>
              <ul className="mt-5 flex-1 space-y-3">
                {individualPoints.map((item) => (
                  <li key={item} className="flex gap-3 text-ink">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand">
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                    <span className={`${inter.className} leading-relaxed`}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <p className={`${inter.className} mt-8 text-sm text-muted`}>
                Kontaktujte nás pre osobné stretnutie, kde Vám všetko
                vysvetlíme a nájdeme najvhodnejšie riešenie.
              </p>

              <ButtonLink
                href="/kontakt"
                className="mt-6 w-full px-8 py-3.5 font-semibold"
              >
                Dohodnúť stretnutie
              </ButtonLink>
            </article>
          </div>
        </Container>
      </section>

      {/* Detailed price list */}
      <section className="border-t border-line bg-cream-dark py-20 md:py-28">
        <Container>
          <span className="mb-3 inline-block text-xs uppercase tracking-[0.25em] text-muted">
            Podrobný cenník
          </span>
          <h2 className="text-3xl md:text-4xl">Mesačné paušály</h2>
          <p
            className={`${inter.className} mt-4 max-w-2xl text-left text-base leading-relaxed text-muted`}
          >
            Cena závisí od počtu účtovných položiek za mesiac. Čím viac
            položiek, tým nižšia cena za každú z nich.
          </p>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-line bg-white">
            <table
              className={`${inter.className} w-full min-w-[720px] border-collapse text-left text-sm`}
            >
              <thead>
                <tr className="border-b border-line bg-cream">
                  <th scope="col" className="px-5 py-4 font-semibold text-ink">
                    Počet položiek
                  </th>
                  {itemCounts.map((count) => (
                    <th
                      key={count}
                      scope="col"
                      className="px-4 py-4 text-right font-semibold tabular-nums text-ink"
                    >
                      {count}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {packages.map((pkg, i) => (
                  <tr
                    key={pkg.name}
                    className={i < packages.length - 1 ? "border-b border-line" : ""}
                  >
                    <th scope="row" className="px-5 py-4 font-normal">
                      <span className="block font-semibold text-ink">
                        {pkg.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted">
                        {pkg.scope}
                      </span>
                    </th>
                    {pkg.prices.map((price, j) => (
                      <td
                        key={j}
                        className={`px-4 py-4 text-right tabular-nums text-ink ${
                          j === 0 ? "font-semibold" : ""
                        }`}
                      >
                        {price} €
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-20 text-3xl md:text-4xl">Doplnkové služby</h2>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {extras.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-line bg-white p-6 md:p-7"
              >
                <h3 className="text-lg leading-snug">{group.title}</h3>
                <ul className={`${inter.className} mt-5 divide-y divide-line`}>
                  {group.rows.map((row) => (
                    <li
                      key={row.label}
                      className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
                    >
                      <span className="text-sm leading-snug text-ink">
                        {row.label}
                        <span className="mt-0.5 block text-xs text-muted">
                          {row.unit}
                        </span>
                      </span>
                      <span className="shrink-0 text-sm font-semibold tabular-nums text-ink">
                        {row.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <dl
            className={`${inter.className} mt-12 grid grid-cols-1 gap-x-8 gap-y-2 text-xs text-muted sm:grid-cols-2 lg:grid-cols-4`}
          >
            {abbreviations.map(([abbr, meaning]) => (
              <div key={abbr} className="flex gap-2">
                <dt className="font-semibold text-ink">{abbr}</dt>
                <dd>{meaning}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <ContactSection />
    </>
  );
}
