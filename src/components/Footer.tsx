import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/ui/Container";
import { FacebookIcon, InstagramIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

function CompanyField({ label, value }: { label: string; value: string | null }) {
  return (
    <li className="text-sm">
      <span className="text-muted">{label}: </span>
      <span className="text-ink">{value ?? "— doplníme —"}</span>
    </li>
  );
}

export function Footer() {
  const { company } = site;

  return (
    <footer className="border-t border-line bg-cream-dark">
      <Container className="py-14">
        <div className="min-w-0 border-b border-line pb-10">
          <Logo size="lg" className="max-w-md" />
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="min-w-0">
          <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-muted">
            Navigácia
          </h4>
          <ul className="space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ink hover:text-muted">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/ochrana-osobnych-udajov"
                className="text-ink hover:text-muted"
              >
                Ochrana osobných údajov
              </Link>
            </li>
            <li>
              <Link href="/subory-cookies" className="text-ink hover:text-muted">
                Súbory cookies
              </Link>
            </li>
          </ul>
        </div>

        <div className="min-w-0">
          <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-muted">
            Údaje o spoločnosti
          </h4>
          <ul className="space-y-2">
            <CompanyField label="Obchodné meno" value={company.legalName} />
            <CompanyField label="IČO" value={site.ico} />
            <CompanyField label="DIČ" value={company.dic} />
            <CompanyField label="IČ DPH" value={company.icDph} />
            <CompanyField label="Sídlo" value={site.address} />
            <CompanyField label="Zápis v ORSR" value={company.orsr} />
          </ul>
        </div>

        <div className="min-w-0">
          <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-muted">
            Sociálne siete
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={site.social.facebook}
                className="inline-flex items-center gap-2 text-ink hover:text-muted"
              >
                <FacebookIcon size={16} /> Facebook
              </a>
            </li>
            <li>
              <a
                href={site.social.instagram}
                className="inline-flex items-center gap-2 text-ink hover:text-muted"
              >
                <InstagramIcon size={16} /> Instagram
              </a>
            </li>
            <li>
              <a
                href={site.social.linkedin}
                className="inline-flex items-center gap-2 text-ink hover:text-muted"
              >
                <LinkedinIcon size={16} /> LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div className="min-w-0">
          <h4 className="mb-4 text-xs uppercase tracking-[0.2em] text-muted">
            Kontakt
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 text-ink hover:text-muted"
              >
                <Phone size={16} /> {site.phone}
              </a>
            </li>
            <li>
              <a
                href={site.emailHref}
                className="inline-flex items-center gap-2 text-ink hover:text-muted"
              >
                <Mail size={16} /> {site.email}
              </a>
            </li>
            <li className="inline-flex items-start gap-2 text-ink">
              <MapPin size={16} className="mt-0.5 shrink-0" /> {site.address}
            </li>
          </ul>
        </div>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-xs text-muted md:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Všetky práva vyhradené.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <Link href="/ochrana-osobnych-udajov" className="hover:text-ink">
              Ochrana osobných údajov
            </Link>
            <span className="hidden text-line md:inline" aria-hidden>
              |
            </span>
            <Link href="/subory-cookies" className="hover:text-ink">
              Súbory cookies
            </Link>
            <span className="hidden text-line md:inline" aria-hidden>
              |
            </span>
            <span>IČO: {site.ico}</span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
