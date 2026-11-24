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
  <>
    Naším cieľom je spracovávanie účtovníctva výlučne v elektronickej podobe a
    na mesačnej báze.
  </>,
  <>
    Pri priebežnom účtovaní Vám vieme omnoho ľahšie poskytnúť obraz
    spoločnosti, pravdepodobnú výšku daní a všeobecne efektívnejšie reagovať na
    vzniknuté situácie (napr. pri prekročení obratu na platcu DPH je len 5
    pracovných dní na podanie registrácie).
  </>,
  <>
    Z tohto dôvodu naše ceny zahŕňajú všetky dane, ktoré sa bežne platia počas
    celého roka (daň z motorových vozidiel, daň z dividend, daň z príjmov
    právnických osôb). Tým pádom mesačne platíte{" "}
    <strong>sumu, ktorá závisí od náročnosti</strong> (počtu účtovných položiek)
    a <strong>spracovania jednotlivých daní</strong> (daň zo závislej činnosti,
    DPH). Po spracovaní DPPO a účtovnej závierky na začiatku ďalšieho roka
    neplatíte žiadnu extra sumu.
  </>,
  <>
    Spolupracujeme so spoločnosťou Doklado — vďaka tomuto prepojeniu
    zabezpečíme pre Vás e-faktúru na prijímanie aj odosielanie. Máte niekoľko
    jednoduchých možností na odovzdávanie dokladov a je len na Vás, ktorú si
    vyberiete. Prehľad o svojej spoločnosti a účtovníctve máte na mesačnej
    báze.
  </>,
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cream-dark to-cream py-28 md:py-40 lg:min-h-[480px] lg:py-48 xl:min-h-[540px] xl:py-52">
        <Container className="flex flex-col justify-center">
          <span className="mb-3 inline-block text-xs uppercase tracking-[0.25em] text-muted">
            Služby
          </span>
          <h1 className="max-w-3xl text-4xl leading-[1.1] md:text-6xl">
            Komplexný ekonomický servis pre <span className="bg-brand px-2">Vašu firmu</span>
          </h1>
          <p className={`${inter.className} mt-6 max-w-xl text-lg text-muted`}>
            Vy sa staráte o Váš biznis, vedenie účtovníctva až po otázky
            strategického rozhodovania sú v našich rukách.
          </p>
        </Container>
      </section>

      <section className="border-t border-line py-12 md:py-16">
        <Container>
          <p className="text-justify-center mx-auto max-w-2xl text-lg leading-relaxed text-ink md:text-xl">
            Každá firma je iná. Niektorí potrebujú len spracovanie faktúr, iní
            chcú plnohodnotného finančného partnera. U nás si vyberiete presne
            to, čo potrebujete — nič navyše, nič chýbajúce.
          </p>
        </Container>
      </section>

      {/* Service detail sections */}
      <section className="border-t border-line">
        <Container>
          <div className="divide-y divide-line">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.slug}
                  id={s.slug}
                  className="scroll-mt-24 py-16 md:py-20"
                >
                  <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                    <div>
                      <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand">
                        <Icon size={26} />
                      </span>
                      <span className="text-xs uppercase tracking-[0.2em] text-muted">
                        {s.title}
                      </span>
                      <h2 className="mt-2 text-3xl md:text-4xl">{s.headline}</h2>
                      <p className="mt-4 max-w-md text-muted">{s.short}</p>
                      <ButtonLink href="/kontakt" className="mt-8">
                        Mám záujem
                      </ButtonLink>
                    </div>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                      <div>
                        <h3 className="mb-4 text-lg">Čo zahŕňa</h3>
                        <ul className="space-y-3">
                          {s.includes.map((item) => (
                            <li key={item} className="flex gap-2.5 text-sm text-muted">
                              <Check size={18} className="mt-0.5 shrink-0 text-ink" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="mb-4 text-lg">Pre koho</h3>
                        <ul className="space-y-3">
                          {s.forWhom.map((item) => (
                            <li key={item} className="flex gap-2.5 text-sm text-muted">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                              {item}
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
      <section className="border-t border-line bg-cream-dark py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow="O spoločnosti" title="Ako pracujeme" />
          <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {howWeWork.map((item, i) => (
              <li
                key={i}
                className="flex gap-4 rounded-2xl border border-line bg-white p-7 leading-relaxed text-ink md:p-8"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                <span className="text-justify">{item}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Process */}
      <section className="border-t border-line py-20 md:py-28">
        <Container className="max-w-7xl px-4 md:px-8 lg:max-w-[1480px] lg:px-10">
          <SectionHeading eyebrow="Postup" title="Ako vyzerá spolupráca" />
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 xl:gap-8">
            {process.map((p) => (
              <div
                key={p.step}
                className="min-h-[220px] rounded-2xl border border-line bg-white p-8 md:min-h-[240px] md:p-10"
              >
                <span className="text-base font-semibold text-muted">{p.step}</span>
                <div className="my-4 h-1 w-12 bg-brand" />
                <h3 className="text-xl md:text-2xl">{p.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing teaser */}
      <section className="border-t border-line bg-cream-dark py-16 md:py-20">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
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
        </Container>
      </section>

      <ContactSection />
    </>
  );
}
