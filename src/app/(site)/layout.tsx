import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CookieConsent } from "@/components/CookieConsent";
import { CookieConsentProvider } from "@/components/CookieConsentProvider";
import { OptionalCookiesScripts } from "@/components/OptionalCookiesScripts";

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <CookieConsentProvider>
      <Header />
      <main>{children}</main>
      <Footer />
      <OptionalCookiesScripts />
      <CookieConsent />
    </CookieConsentProvider>
  );
}
