import { visitCopy } from "@/lib/nearby-visit";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/translations";
import { nearbyCopy, nearbyPath, nearbyLocales } from "@/lib/nearby";

const languages = { es: "Español", en: "English", zh: "中文", qu: "Runasimi" };

export default function NearbyFrame({ locale, slug, children }: {
  locale: Locale;
  slug?: string;
  children: ReactNode;
}) {
  const t = nearbyCopy[locale];
  return (
    <>
      <header className="nearby-header">
        <div className="nearby-bar">
          <a href={`/${locale}`}>{t.home}</a>
          <nav className="lang-switcher" aria-label={visitCopy[locale].language}>
            {nearbyLocales.map((language) => (
              <a key={language} className={`lang-btn${language === locale ? " active" : ""}`}
                href={nearbyPath(language, slug)} lang={language} hrefLang={language}
                aria-current={language === locale ? "page" : undefined}>{languages[language]}</a>
            ))}
          </nav>
        </div>
      </header>
      <main className="section nearby-main">{children}</main>
      <footer className="site-footer">
        <p className="footer-text">© 2026 {t.home}</p>
        <div className="footer-links-grid">
          {["privacy", "terms", "cookies"].map((path, index) => (
            <a key={path} className="footer-link-item" href={`/${path}`}>{t.legal[index]}</a>
          ))}
        </div>
      </footer>
    </>
  );
}
