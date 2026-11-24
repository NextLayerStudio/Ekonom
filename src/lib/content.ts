import {
  Users,
  ReceiptText,
  BarChart3,
  Handshake,
  ShieldCheck,
  Calculator,
  User,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  headline: string;
  /** Text on the homepage service card */
  card: string;
  /** Text on the services page */
  short: string;
  includes: string[];
  forWhom: string[];
};

export const services: Service[] = [
  {
    slug: "vedenie-uctovnictva",
    icon: Calculator,
    title: "Vedenie účtovníctva",
    headline: "Podvojné aj jednoduché účtovníctvo",
    card: "Podvojné aj jednoduché účtovníctvo, spracovanie dokladov na mesačnej báze, príprava DPH, komunikácia s úradmi.",
    short:
      "Mesačné spracovanie dokladov, príprava podkladov k DPH, komunikácia s úradmi.",
    includes: [
      "Spracovanie prvotných dokladov",
      "Vedenie účtovných agend",
      "Príprava podkladov k DPH, daňových priznaní a kontrolných výkazov",
      "Ročná účtovná závierka",
      "Komunikácia s úradmi za Vás",
    ],
    forWhom: [
      "Živnostníci a SZČO",
      "Malé a stredné firmy (s.r.o.)",
      "Startupy v raste",
    ],
  },
  {
    slug: "mzdova-agenda",
    icon: Users,
    title: "Mzdová agenda",
    headline: "Mzdy, odvody, prihlásenia — všetko v poriadku",
    card: "Mesačné spracovanie miezd, výkazy do inštitúcií. Prihlášky a odhlášky zamestnancov. Ročné zúčtovanie daní.",
    short:
      "Mesačné spracovanie miezd, výkazy do inštitúcií, prihlášky a odhlášky zamestnancov, ročné zúčtovanie daní.",
    includes: [
      "Mesačné spracovanie miezd",
      "Výkazy do inštitúcií",
      "Prihlášky a odhlášky zamestnancov",
      "Ročné zúčtovanie dane zo mzdy",
      "Mzdová dokumentácia",
    ],
    forWhom: [
      "Firmy so zamestnancami",
      "Rastúce tímy",
      "Firmy s brigádnikmi a dohodármi",
    ],
  },
  {
    slug: "danove-poradenstvo",
    icon: ReceiptText,
    title: "Daňové poradenstvo",
    headline: "Legálne menej platiť na daniach",
    card: "Optimalizácia daňovej záťaže, daňová analýza, príprava daňového priznania. Zastupovanie pri daňovej kontrole.",
    short:
      "Daňová analýza, optimalizácia daňovej záťaže, zastupovanie pri daňových kontrolách.",
    includes: [
      "Daň z príjmov FO a PO",
      "Optimalizácia daňového základu",
      "Daňové priznania všetkých typov",
      "Poradenstvo k DPH",
      "Zastupovanie pri kontrolách",
    ],
    forWhom: [
      "Podnikatelia so ziskom",
      "Firmy pred závierkou",
      "Každý, kto chce platiť férovo",
    ],
  },
  {
    slug: "financne-vykazy",
    icon: BarChart3,
    title: "Finančné výkazy a reporting",
    headline: "Viete, kde stojí Vaša firma?",
    card: "Súvaha, výkaz ziskov a strát, cash flow analýzy — prehľad, ktorý potrebujete na rozhodovanie.",
    short:
      "Súvaha, výkaz ziskov a strát, cash flow analýzy — prehľad, ktorý potrebujete na rozhodovanie.",
    includes: [
      "Mesačné a kvartálne reporty",
      "Cash-flow prehľady",
      "Analýza nákladov a výnosov",
      "Prehľadné dashboardy",
      "Podklady pre banky a investorov",
    ],
    forWhom: [
      "Majitelia, ktorí chcú prehľad",
      "Firmy plánujúce rast",
      "Startupy pred investíciou",
    ],
  },
  {
    slug: "ekonomicke-poradenstvo",
    icon: Calculator,
    title: "Ekonomické poradenstvo",
    headline: "Stratégia, nie len čísla",
    card: "Analýza nákladov, cenovej stratégie, plánovanie a finančné prognózy pre rast Vašej firmy.",
    short:
      "Analýza nákladov, cenovej stratégie, plánovanie a finančné prognózy pre rast Vašej firmy.",
    includes: [
      "Nastavenie cenotvorby a marží",
      "Finančné plánovanie a rozpočty",
      "Vyhodnotenie investícií",
      "Pomoc s výberom právnej formy a registráciami na DÚ, SP a ZP",
      "Sparring partner pre majiteľa",
    ],
    forWhom: [
      "Majitelia riešiaci stratégiu",
      "Začínajúci podnikatelia",
      "Každý, kto chce rásť s prehľadom",
    ],
  },
];

export const values = [
  {
    icon: Handshake,
    title: "Transparentnosť",
    text: "Žiadne skryté poplatky ani prekvapenia. Vždy viete, za čo platíte a prečo.",
  },
  {
    icon: Users,
    title: "Zrozumiteľnosť",
    text: "Vysvetlíme Vám čísla ľudskou rečou, bez zbytočného účtovníckeho žargónu.",
  },
  {
    icon: ShieldCheck,
    title: "Spoľahlivosť",
    text: "Termíny sú termíny. Na našu prácu sa môžete spoľahnúť za každých okolností.",
  },
];

export const homeValues = [
  {
    icon: Calculator,
    title: "Poriadok v číslach",
    lines: [
      "Vždy viete, kde stojíte.",
      "Žiadne prekvapenia od daňového úradu.",
    ],
  },
  {
    icon: User,
    title: "Ľudský prístup",
    lines: [
      "Nehovoríme v paragrafoch.",
      "Vysvetlíme Vám všetko zrozumiteľne.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Spoľahlivosť",
    lines: ["Termíny sú pre nás záväzok,", "nie odporúčanie."],
  },
];

export const industries = [
  "E-commerce a online podnikanie",
  "Obchod a distribúcia",
  "Zdravotníctvo a wellness",
  "Gastronómia a pohostinstvo",
  "Stavebníctvo a remeslá",
  "Kreatívny priemysel (agentúry, freelanceri)",
  "IT sféra",
];

export const education = [
  "Vysokoškolské vzdelanie v odbore účtovníctvo a audítorstvo — Ekonomická univerzita v Bratislave",
];

export const process = [
  {
    step: "Krok 1",
    title: "Nezáväzná konzultácia",
    text: "Spoznáme sa, poviete nám o svojej firme a my navrhneme, ako Vám vieme pomôcť.",
  },
  {
    step: "Krok 2",
    title: "Návrh spolupráce",
    text: "Pripravíme jasnú ponuku s rozsahom služieb a transparentnou cenou.",
  },
  {
    step: "Krok 3",
    title: "Spustenie",
    text: "Prevezmeme agendu, nastavíme procesy a odovzdávanie podkladov.",
  },
  {
    step: "Krok 4",
    title: "Priebežná spolupráca",
    text: "Pravidelný reporting, dostupnosť pri otázkach a proaktívne rady.",
  },
];

export const testimonials = [
  {
    quote:
      "Oceňujeme osobný prístup, rýchlu komunikáciu a ochotu vždy poradiť. Všetko nám vysvetlia zrozumiteľne a na dôležité termíny nás včas upozornia. Máme istotu, že je o naše účtovníctvo postarané, a môžeme sa naplno venovať podnikaniu.",
    name: "M&A Consulting",
    role: "",
  },
  {
    quote:
      "Konečne mám účtovníkov, ktorí nám veci vysvetlia ľudsky a zrozumiteľne. Na otázky dostávam jasné odpovede a pri rozhodovaní sa mám s kým poradiť.",
    name: "TH-Solutions",
    role: "",
  },
  {
    quote:
      "Vyhovuje mi príjemná a priama komunikácia. Poznajú naše podnikanie, pamätajú si, čo riešime, a nemusíme pri každej otázke vysvetľovať všetko odznova. Spoluprácu určite odporúčame.",
    name: "MV-Soft",
    role: "",
  },
  {
    quote:
      "Pri rozbiehaní podnikania som mala množstvo otázok. Trpezlivo nám vysvetlili naše povinnosti a pomohli nastaviť všetko dôležité aj nad rámec bežných účtovných služieb. Veľmi nám to uľahčilo začiatky.",
    name: "Cukríková Janka",
    role: "",
  },
];
