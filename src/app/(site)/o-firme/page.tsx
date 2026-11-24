import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactSection } from "@/components/ContactSection";
import { values, industries, education } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "O firme",
  description:
    "Happy Gold — tím účtovníkov pre malé a stredné firmy na Slovensku.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-16 md:py-24">
        <Container className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <span className="mb-3 inline-block text-xs uppercase tracking-[0.25em] text-muted">
              O firme
            </span>
            <h1 className="text-4xl leading-[1.1] md:text-6xl">{site.name}</h1>
            <p className="mt-4 text-xl md:text-2xl">
              Účtovníci pre firmy, ktoré to myslia <span className="bg-brand px-1">vážne</span>.
            </p>
            <p className="mt-6 max-w-md text-muted">
              Pomáhame majiteľom firiem mať vo financiách poriadok a rozhodovať
              sa na základe čísel — nie pocitov.
            </p>
          </div>
          <ImagePlaceholder
            src={site.aboutImage}
            alt={`Tím ${site.name}`}
            rounded
            priority
            objectPosition="center 20%"
            className="aspect-[4/5] w-full"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </Container>
      </section>

      {/* Story */}
      <section className="border-t border-line py-20 md:py-28">
        <Container className="grid grid-cols-1 items-start gap-12 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionHeading
              eyebrow="Príbeh"
              title="Ako som sa stal partnerom pre malé firmy"
            />
            <div className="mt-6 space-y-4 leading-relaxed text-ink">
              <p>
                S účtovnou praxou som začal už počas inžinierskeho štúdia na
                Ekonomickej univerzite vo väčšej účtovnej spoločnosti, kde som
                hneď v prvom týždni dostal pred seba šanón dokladov so slovami
                — „Účtuj! Keby niečo nevieš, pýtaj sa.“ A od tej chvíle{" "}
                <span className="underline decoration-brand decoration-2 underline-offset-4">
                  účtujem
                </span>
                . Vtedy to bolo stresujúce, dnes, roky neskôr, už viem, že to
                nemohla byť lepšia škola.
              </p>
              <p>
                Vďaka tomuto prístupu som sa veľmi rýchlo naučil viesť
                účtovníctvo samostatne, spracovávať všetky typy daní — od DPH,
                dane z motorových vozidiel po to najdôležitejšie, čo veľa ľudí
                vyhľadáva — daň z príjmov, firiem aj fyzických osôb.
              </p>
              <p>
                Časom prichádzali nové výzvy, komplikovanejšie prípady, väčšie
                spoločnosti, ale jedna vec sa nikdy nemenila — vypočítal som
                daňovú povinnosť, poslal klientovi vyplnené daňové priznanie a
                tým to skončilo.
              </p>
              <p>
                V jednom momente, keď som sedel s klientom hodiny nad jeho
                účtovníctvom, kedy neustále presúval peniaze medzi súkromným
                účtom a firemným, aby uhradil záväzky, ktoré v ten moment{" "}
                <em>horeli</em> najviac, uvedomil som si, že toto je podstata
                účtovníctva — pomáhať ľuďom, a nielen vyplniť formuláre,
                odoslať ich na finančnú správu a neozvať sa do ďalšieho roka.
              </p>
              <p>
                Preto som sa rozhodol pracovať výhradne s malými a strednými
                firmami. Nie hromadne, nie anonymne, nie bez spolupráce. Každý
                klient je pre mňa partner, nie číslo v systéme. Preto moja
                spolupráca s ním už nevyzerá jednoducho ako výpočet a
                odoslanie. S každým klientom si preberieme, ako vyzerá jeho
                aktuálne účtovníctvo, čo on očakáva, čo všetko vieme upraviť a
                kde sa vieme posunúť. Tu vzniká príležitosť na tzv. kreovanie a
                využívam pri tom rôzne prostriedky daňovej optimalizácie. Na
                konci dňa odchádza klient spokojný s našou spoločnou prácou.
              </p>
            </div>
          </div>
          <ImagePlaceholder
            src={site.aboutStoryImage}
            alt="Práca s klientmi a účtovníctvom"
            rounded
            objectPosition="center 14%"
            className="aspect-[4/5] w-full md:sticky md:top-28"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </Container>
      </section>

      {/* Values */}
      <section className="border-t border-line bg-cream-dark py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow="Hodnoty" title="V čo veríme" align="center" />
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="text-center">
                  <span className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand">
                    <Icon size={26} />
                  </span>
                  <h3 className="text-xl">{v.title}</h3>
                  <p className="text-justify-center mt-2 text-sm text-muted">
                    {v.text}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Education */}
      <section className="border-t border-line py-20 md:py-28">
        <Container className="max-w-4xl">
          <SectionHeading eyebrow="Kvalifikácia" title="Vzdelanie" />
          <div className="mt-10 rounded-2xl border border-line bg-white px-6 py-8 md:mt-12 md:px-10 md:py-10">
            {education.map((item) => (
              <p
                key={item}
                className="text-pretty text-lg leading-[1.75] text-ink md:text-xl"
              >
                {item}
              </p>
            ))}
          </div>
        </Container>
      </section>

      {/* Experience / industries */}
      <section className="border-t border-line bg-cream-dark py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="Skúsenosti"
            title="Spoločných 8 rokov skúseností"
            subtitle="Za roky praxe sme pracovali s firmami z rôznych odvetví."
          />
          <div className="mt-10 flex flex-wrap gap-3">
            {industries.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-ink px-5 py-2.5 text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-10 max-w-xl text-muted">
            Každé odvetvie má svoje špecifiká — a my im rozumieme.
          </p>
        </Container>
      </section>

      {/* Off hours */}
      <section className="border-t border-line py-20 md:py-28">
        <Container>
          <SectionHeading eyebrow="Mimo práce" title="Keď nezapínam Excel" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            Mimo práce sa rád socializujem s ľuďmi pri stolných hrách,
            rekreačne jazdím na bicykli, čítam beletriu a zaujímam sa o domácu
            politiku. Verím, že dobrý účtovník musí rozumieť svetu — nielen
            tabuľkám.
          </p>
        </Container>
      </section>

      <ContactSection />
    </>
  );
}
