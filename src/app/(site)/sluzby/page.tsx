import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactSection } from "@/components/ContactSection";
import { services, process } from "@/lib/content";
import { inter } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Služby",
  description:
    "Účtovníctvo, mzdová agenda, dane, finančné výkazy a ekonomické poradenstvo pre firmy.",
};

const howWeWork = [
  {
    title: "Elektronicky a mesačne",
    text: "Naším cieľom je spracovávanie účtovníctva výlučne v elektronickej podobe a na mesačnej báze.",
  },
  {
    title: "Priebežný prehľad",
    text: "Pri priebežnom účtovaní Vám vieme omnoho ľahšie poskytnúť obraz spoločnosti, pravdepodobnú výšku daní a efektívnejšie reagovať na vzniknuté situácie — napríklad pri prekročení obratu na platcu DPH je len 5 pracovných dní na podanie registrácie.",
  },
  {
    title: "Cena bez prekvapení",
    text: "Naše ceny zahŕňajú dane bežne platené počas roka (DMV, daň z dividend, DPPO). Mesačne platíte sumu podľa náročnosti a spracovania daní. Po DPPO a závierke na začiatku ďalšieho roka neplatíte žiadnu extra sumu.",
  },
  {
    title: "Doklady bez chaosu",
    text: "Spolupracujeme so spoločnosťou Doklado — zabezpečíme e-faktúru na prijímanie aj odosielanie. Máte niekoľko jednoduchých možností odovzdávania dokladov. Prehľad o spoločnosti máte na mesačnej báze.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cream-dark to-cream py-24 md:py-32 lg:py-36">
        <div
          className="pointer-events-none absolute left-0 top-0 hidden h-full w-1.5 bg-brand md:block"
          aria-hidden
        />
        <Container>
          <span className="mb-4 inline-block text-xs uppercase tracking-[0.25em] text-muted">
            Služby
          </span>
          <h1 className="max-w-3xl text-4xl leading-[1.08] md:text-5xl lg:text-6xl">
            Komplexný ekonomický servis pre{" "}
            <span className="bg-brand px-2">Vašu firmu</span>
          </h1>
          <p
            className={`${inter.className} mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl`}
          >
            Vy sa staráte o Váš biznis, vedenie účtovníctva až po otázky
            strategického rozhodovania sú v našich rukách.
          </p>

          <nav
            aria-label="Prehľad služieb"
            className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-8"
          >
            {services.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className={`${inter.className} text-sm text-ink underline-offset-4 transition-colors hover:text-muted hover:underline`}
              >
                {s.title}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      {/* Intro */}
      <section className="border-b border-line py-14 md:py-20">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[auto_1fr] md:gap-14">
            <div
              className="hidden h-full w-1 shrink-0 bg-brand md:block md:min-h-[7rem]"
              aria-hidden
            />
            <p
              className={`${inter.className} max-w-2xl text-lg leading-relaxed text-ink md:text-xl md:leading-relaxed`}
            >
              Každá firma je iná. Niektorí potrebujú len spracovanie faktúr, iní
              chcú plnohodnotného finančného partnera. U nás si vyberiete
              presne to, čo potrebujete — nič navyše, nič chýbajúce.
            </p>
          </div>
        </Container>
      </section>

      {/* Service detail sections */}
      <section>
        <Container>
          <div>
            {services.map((s, i) => {
              const Icon = s.icon;
              const index = String(i + 1).padStart(2, "0");
              const reverse = i % 2 === 1;

              return (
                <div
                  key={s.slug}
                  id={s.slug}
                  className="scroll-mt-24 border-b border-line py-16 md:py-24"
                >
                  <div
                    className={`grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16 ${
                      reverse ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <div>
                      <div className="mb-6 flex items-center gap-4">
                        <span
                          className={`${inter.className} text-sm tabular-nums tracking-widest text-muted`}
                        >
                          {index}
                        </span>
                        <span className="h-px flex-1 bg-line" aria-hidden />
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand">
                          <Icon size={22} strokeWidth={1.4} />
                        </span>
                      </div>

                      <span className="text-xs uppercase tracking-[0.2em] text-muted">
                        {s.title}
                      </span>
                      <h2 className="mt-2 max-w-md text-3xl leading-tight md:text-4xl">
                        {s.headline}
                      </h2>
                      <p
                        className={`${inter.className} mt-5 max-w-md text-base leading-relaxed text-muted md:text-lg`}
                      >
                        {s.short}
                      </p>
                      <ButtonLink href="/kontakt" className="mt-8">
                        Mám záujem
                      </ButtonLink>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="rounded-2xl border border-line bg-cream-dark/60 p-6 md:p-7">
                        <h3 className="text-base font-semibold tracking-wide">
                          Čo zahŕňa
                        </h3>
                        <ul className="mt-5 space-y-3.5">
                          {s.includes.map((item) => (
                            <li
                              key={item}
                              className={`${inter.className} flex gap-2.5 text-left text-sm leading-snug text-muted`}
                            >
                              <Check
                                size={16}
                                className="mt-0.5 shrink-0 text-ink"
                              />
                              <span className="text-left">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl border border-line bg-white p-6 md:p-7">
                        <h3 className="text-base font-semibold tracking-wide">
                          Pre koho
                        </h3>
                        <ul className="mt-5 space-y-3.5">
                          {s.forWhom.map((item) => (
                            <li
                              key={item}
                              className={`${inter.className} flex gap-2.5 text-left text-sm leading-snug text-muted`}
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                              <span className="text-left">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* How we work */}
      <section className="border-b border-line bg-cream-dark py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow="O spoločnosti" title="Ako pracujeme" />
          <ol className="mt-14 divide-y divide-line border-y border-line">
            {howWeWork.map((item, i) => (
              <li
                key={item.title}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-[5rem_1fr] md:gap-10 md:py-10"
              >
                <span
                  className={`${inter.className} text-sm tabular-nums tracking-widest text-muted`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl md:text-2xl">{item.title}</h3>
                  <p
                    className={`${inter.className} mt-3 max-w-2xl text-base leading-relaxed text-muted`}
                  >
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Process */}
      <section className="border-b border-line py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow="Postup" title="Ako vyzerá spolupráca" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {process.map((p, i) => (
              <div
                key={p.step}
                className="relative flex flex-col border-t-4 border-brand bg-cream-dark/50 px-6 pb-8 pt-7"
              >
                <span
                  className={`${inter.className} text-xs uppercase tracking-[0.18em] text-muted`}
                >
                  {p.step}
                </span>
                <span
                  className="pointer-events-none absolute right-4 top-4 text-4xl font-serif text-ink/8"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-xl leading-snug">{p.title}</h3>
                <p
                  className={`${inter.className} mt-3 text-sm leading-relaxed text-muted`}
                >
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing teaser */}
      <section className="border-b border-line py-16 md:py-20">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-line bg-cream-dark px-8 py-10 md:flex-row md:items-center md:px-12 md:py-12">
            <div className="max-w-xl">
              <span className="mb-3 inline-block text-xs uppercase tracking-[0.25em] text-muted">
                Cenník
              </span>
              <h2 className="text-3xl md:text-4xl">
                Mesačný paušál od{" "}
                <span className="bg-brand px-1.5">80 €</span>
              </h2>
              <p className={`${inter.className} mt-4 text-muted`}>
                Transparentná cena bez skrytých poplatkov. Balíček prispôsobíme
                potrebám Vašej firmy.
              </p>
            </div>
            <ButtonLink href="/cennik" className="px-10 py-4 font-semibold">
              Zobraziť cenník
            </ButtonLink>
          </div>
        </Container>
      </section>

      <ContactSection />
    </>
  );
}
