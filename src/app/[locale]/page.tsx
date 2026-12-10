"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { LangProvider, useLang } from "@/components/LangProvider";
import { useTheme } from "next-themes";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { WeatherSection } from "@/components/WeatherSection";
import { StructuredData } from "@/components/StructuredData";
import galleryImagesData from "@/gallery-data.json";
import { nearbyCopy, nearbyHomeLinks, nearbyLocale, nearbyPath } from "@/lib/nearby-navigation";
import { ENTITY } from "@/lib/site-config";

// Temporary: using minimal translations for build
// import { translations } from "@/i18n/translations";
// TODO: Restore full translations after completing all language updates

const MAPS_URL = ENTITY.mapsShareUrl;
const OFFICIAL_TOURISM_URL = ENTITY.govtTourismUrl;

const GOOGLE_REVIEWS = [
  { name: "María G.", avatar: "MG", rating: 5, date: "2025-02-10", text: "El Cristo de la Concordia es impresionante. La vista desde la base es espectacular y la estatua es una obra maestra del arte religioso." },
  { name: "John S.", avatar: "JS", rating: 5, date: "2025-01-15", text: "Amazing monument in Cochabamba. The statue is beautifully crafted and the surrounding area is peaceful and well-maintained." },
  { name: "Carlos R.", avatar: "CR", rating: 4, date: "2024-12-20", text: "Un lugar sagrado en Cochabamba. El monumento es imponente y transmite un mensaje de paz y unidad." },
  { name: "李明", avatar: "李", rating: 5, date: "2024-11-10", text: "和谐基督纪念碑非常壮观，雕塑精美，周围环境宁静，是科恰班巴重要的宗教和文化地标。" },
  { name: "Ana P.", avatar: "AP", rating: 5, date: "2024-10-25", text: "Hermoso monumento en Cochabamba. Muy recomendable visitar. El mensaje de concordia es inspirador." },
  { name: "Robert W.", avatar: "RW", rating: 4, date: "2024-09-15", text: "Beautiful religious monument. Great place for reflection and photography. The statue is well-crafted and the location is peaceful." }
];

function ScrollReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div style={{ width: "24px", height: "24px" }} />;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="theme-toggle-btn"
      aria-label="Toggle theme"
      style={{
        background: "none",
        border: "none",
        color: "#fff",
        cursor: "pointer",
        padding: "0.25rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {theme === "dark" ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}

function Nav({ locale }: { locale: ReturnType<typeof nearbyLocale> }) {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`site-nav ${scrolled ? "scrolled" : ""}`}>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.1rem" }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700, color: "#fff", lineHeight: 1.1 }}>
          {ENTITY.shortName}
        </span>
        <span className="nav-brand-fullname" style={{ fontFamily: "var(--font-body)", fontSize: "0.62rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)" }}>
          {ENTITY.fullName} · {ENTITY.city}, {ENTITY.country}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
        <div className="nav-links">
          <a href="#about">{t.entity.label}</a>
          <a href="#history">{t.nav.history}</a>
          <a href="#stories">{t.nav.stories}</a>
          <a href="#architecture">{t.nav.architecture}</a>
          <a href="#monuments">{t.nav.monuments}</a>
          <a href="#visiting">{t.nav.visiting}</a>
          <a href="#amenities">{t.nav.amenities}</a>
          <a href="#transportation">{t.nav.transportation}</a>
          <a href="#recorrido">{t.nav.recorrido}</a>
          <a href="#gallery">{t.nav.gallery}</a>
          <a href="#reviews">{t.nav.reviews}</a>
          <a href="#faq">{t.nav.faq}</a>
          <a href="#location">{t.nav.location}</a>
          <a href="#nearby">{nearbyCopy[locale].nearbyNav}</a>
        </div>
        <ThemeToggle />
        <LanguageSwitcher />
      </div>
    </nav>
  );
}

function Hero() {
  const { t, locale } = useLang();
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-texture" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-tagline">{t.hero.tagline}</p>
        <h1 className="hero-title">
          {t.hero.title}
          <span className="hero-title-city"> ({t.hero.city})</span>
        </h1>
        <p className="hero-official-name">
          {ENTITY.fullName} · {ENTITY.city}, {ENTITY.province}, {ENTITY.country}
        </p>
        <p className="hero-subtitle">{t.hero.subtitle}</p>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "1.5rem" }}>
          {t.hero.tags?.map((tag: string, i: number) => (
            <span key={i} style={{ background: "rgba(255,255,255,0.2)", padding: "0.25rem 0.75rem", borderRadius: "100px", fontSize: "0.85rem", fontWeight: 600, color: "#fff", backdropFilter: "blur(4px)", border: "1px solid rgba(255,255,255,0.3)" }}>
              {tag}
            </span>
          ))}
        </div>
        
        <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)", padding: "1rem 2rem", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.2)", margin: "2rem auto", flexWrap: "wrap", maxWidth: "800px" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "var(--color-gold)", fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px" }}>{locale === "zh" ? "绝对海拔" : locale === "es" ? "Altitud" : "Altitude"}</div>
            <div style={{ color: "#fff", fontSize: "1.2rem", fontWeight: 700 }}>2,840 m</div>
          </div>
          <div style={{ width: "1px", background: "rgba(255,255,255,0.2)" }} />
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "var(--color-gold)", fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px" }}>{locale === "zh" ? "相对高度" : locale === "es" ? "Altura Relativa" : "Relative Height"}</div>
            <div style={{ color: "#fff", fontSize: "1.2rem", fontWeight: 700 }}>265 m</div>
          </div>
          <div style={{ width: "1px", background: "rgba(255,255,255,0.2)" }} />
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "var(--color-gold)", fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px" }}>{locale === "zh" ? "雕像总高" : locale === "es" ? "Altura Total" : "Total Height"}</div>
            <div style={{ color: "#fff", fontSize: "1.2rem", fontWeight: 700 }}>40.44 m</div>
          </div>
          <div style={{ width: "1px", background: "rgba(255,255,255,0.2)" }} />
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "var(--color-gold)", fontSize: "0.85rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "1px" }}>{locale === "zh" ? "Plus Code 坐标" : locale === "es" ? "Coordenadas" : "Coordinates"}</div>
            <div style={{ color: "#fff", fontSize: "1.2rem", fontWeight: 700 }}>JV88+72C</div>
          </div>
        </div>

        <a href="#history" className="hero-cta">
          {t.hero.cta}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </a>
      </div>
      <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
        <div className="hero-meta">
          <div className="hero-rating">4.5</div>
          <div className="hero-stars">★ ★ ★ ★ ★</div>
          <div className="hero-reviews">{ENTITY.reviewCount.toLocaleString("en-US")} {t.rating.reviews} · {t.rating.source}</div>
        </div>
      </a>
    </section>
  );
}

function EntitySection() {
  const { t } = useLang();
  // 地理面包屑与归属层级：{{ATTRACTION_FULL_NAME}} → {{CITY_NAME}} → {{STATE_PROVINCE}} → {{COUNTRY_NAME}}
  const breadcrumb = [ENTITY.fullName, ENTITY.city, ENTITY.province, ENTITY.country];

  return (
    <section id="about" className="section">
      <ScrollReveal>
        <p className="section-label">{t.entity.label}</p>
        <h2 className="section-title">{t.entity.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>

      <ScrollReveal>
        <p className="about-text" style={{ whiteSpace: "pre-line", marginBottom: "2rem" }}>
          {renderText(t.entity.intro)}
        </p>
      </ScrollReveal>

      <ScrollReveal>
        <nav aria-label="Breadcrumb" className="entity-breadcrumb">
          <span className="entity-breadcrumb-label">{t.entity.breadcrumbTitle}</span>
          {breadcrumb.map((item, i) => (
            <span key={i} className="entity-breadcrumb-item">
              {i > 0 && <span className="entity-breadcrumb-sep" aria-hidden="true">→</span>}
              <span className={i === 0 ? "entity-breadcrumb-primary" : ""}>{item}</span>
            </span>
          ))}
        </nav>
      </ScrollReveal>

      <ScrollReveal>
        <div className="entity-nearby">
          <h3 className="entity-nearby-title">{t.entity.nearbyTitle}</h3>
          <p className="about-text" style={{ marginBottom: 0, whiteSpace: "pre-line" }}>
            {renderText(t.entity.nearby)}
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}

function renderText(text: string) {
  if (!text) return null;
  // Replace **text** with <strong>text</strong>
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

function History() {
  const { t } = useLang();

  return (
    <section id="history" className="section">
      <ScrollReveal>
        <p className="section-label">01</p>
        <h2 className="section-title">{t.history.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <p className="about-text" style={{ whiteSpace: "pre-line", marginBottom: "3rem" }}>{renderText(t.history.intro)}</p>
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ padding: "2rem", background: "var(--color-cream)", borderRadius: "12px", border: "1px solid rgba(0,0,0,0.05)", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "-10px", right: "-10px", opacity: 0.05, transform: "rotate(15deg)" }}>
            <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
            <span style={{ fontSize: "1.5rem" }}>🔍</span>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, color: "var(--color-deep)", margin: 0 }}>
              {t.curiosities.title}
            </h3>
          </div>
          <p style={{ fontSize: "1rem", color: "var(--color-earth-soft)", lineHeight: "1.6", margin: 0, position: "relative", zIndex: 1, whiteSpace: "pre-line" }}>
            {renderText(t.curiosities.content)}
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}

function Recorrido() {
  const { t } = useLang();

  return (
    <section id="recorrido" className="section" style={{ background: "rgba(0,0,0,0.02)" }}>
      <ScrollReveal>
        <p className="section-label">{t.recorrido.label}</p>
        <h2 className="section-title">{t.recorrido.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>

      <ScrollReveal>
        <p className="about-text" style={{ marginBottom: "2.5rem" }}>{renderText(t.recorrido.intro)}</p>
      </ScrollReveal>

      <ScrollReveal>
        <h3 className="recorrido-subtitle">{t.recorrido.stationsTitle}</h3>
        <ol className="via-crucis-list">
          {t.recorrido.stations.map((s: string, i: number) => (
            <li className="via-crucis-item" key={i}>
              <span className="via-crucis-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="via-crucis-name">{s}</span>
            </li>
          ))}
        </ol>
      </ScrollReveal>

      <ScrollReveal>
        <div className="via-crucis-sepulcro">
          <h4 className="via-crucis-sepulcro-title">✦ {t.recorrido.sepulcroTitle}</h4>
          <p>{renderText(t.recorrido.sepulcroNote)}</p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <h3 className="recorrido-subtitle">{t.recorrido.caminoTitle}</h3>
        <p className="about-text" style={{ marginBottom: "2.5rem" }}>{renderText(t.recorrido.camino)}</p>
      </ScrollReveal>

      <ScrollReveal>
        <h3 className="recorrido-subtitle">{t.recorrido.routesTitle}</h3>
        <div className="recorrido-routes">
          {t.recorrido.routes.map((r, i: number) => (
            <div className="recorrido-route-card" key={i}>
              <h4 className="recorrido-route-name">{r.name}</h4>
              <div className="recorrido-route-meta">{r.meta}</div>
              <p className="recorrido-route-desc">{renderText(r.description)}</p>
              <div className="recorrido-route-best">{r.bestFor}</div>
            </div>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="bring-section" style={{ marginTop: "3rem" }}>
          <div className="bring-title">{t.recorrido.tipsTitle}</div>
          <ul className="bring-list">
            {t.recorrido.tips.map((tip: string, i: number) => (
              <li key={i}>{renderText(tip)}</li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </section>
  );
}

function Stories() {
  const { t } = useLang();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="stories" className="section" style={{ background: "rgba(0,0,0,0.02)" }}>
      <ScrollReveal>
        <p className="section-label">02</p>
        <h2 className="section-title">{t.stories.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <p className="about-text" style={{ marginBottom: "2.5rem" }}>{renderText(t.stories.intro)}</p>
      </ScrollReveal>
      <ScrollReveal>
        <div className="stories-list">
          {t.stories.items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div className={`story-item${isOpen ? " expanded" : ""}`} key={i}>
                <button
                  type="button"
                  className="story-question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                >
                  <span className="story-index">{String(i + 1).padStart(2, "0")}</span>
                  <span className="story-title">{item.title}</span>
                  <span className="story-toggle" aria-hidden="true">{isOpen ? "−" : "+"}</span>
                </button>
                {isOpen && <div className="story-answer">{renderText(item.content)}</div>}
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
}

function Amenities() {
  const { t } = useLang();

  return (
    <section id="amenities" className="section">
      <ScrollReveal>
        <p className="section-label">08</p>
        <h2 className="section-title">{t.amenities.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <p className="about-text" style={{ marginBottom: "1.5rem" }}>{renderText(t.amenities.intro)}</p>
      </ScrollReveal>
      <ScrollReveal>
        <p className="amenities-disclaimer">⚖️ {renderText(t.amenities.disclaimer)}</p>
      </ScrollReveal>
      <ScrollReveal>
        <div className="amenities-grid">
          {t.amenities.items.map((item, i) => (
            <div className="amenity-card" key={i}>
              <div className="amenity-icon" aria-hidden="true">{item.icon}</div>
              <h3 className="amenity-title">{item.title}</h3>
              <p className="amenity-desc">{renderText(item.description)}</p>
              <p className="amenity-tip">💡 {renderText(item.tip)}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

function Architecture() {
  const { t } = useLang();
  
  return (
    <section id="architecture" className="section" style={{ background: "rgba(0,0,0,0.02)" }}>
      <ScrollReveal>
        <p className="section-label">03</p>
        <h2 className="section-title">{t.architecture.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      
      <ScrollReveal>
        <p className="about-text" style={{ whiteSpace: "pre-line", marginBottom: "3rem" }}>{renderText(t.architecture.intro)}</p>
      </ScrollReveal>
      
      <ScrollReveal>
        <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", marginBottom: "3rem" }}>
          {Object.entries(t.architecture.specs).map(([key, spec]: [string, any]) => (
            <div key={key} style={{ padding: "1.5rem", background: "#fff", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.05)", boxShadow: "0 4px 12px rgba(0,0,0,0.02)" }}>
              <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                {key === "structure" ? "🏗️" : key === "design" ? "⚙️" : "✨"} {spec.title}
              </h4>
              <p style={{ fontSize: "0.95rem", color: "var(--color-earth-soft)", lineHeight: "1.6" }}>{renderText(spec.content)}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
      
      <ScrollReveal>
        <div style={{ background: "#fff", borderRadius: "12px", padding: "2rem", border: "1px solid rgba(0,0,0,0.05)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "1.5rem" }}>
            {t.architecture.plaque.title}
          </h3>
          <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
            {t.architecture.plaque.items.map((item: { label: string; value: string }, i: number) => (
              <div key={i} style={{ padding: "1rem", background: "rgba(0,0,0,0.02)", borderRadius: "6px", borderLeft: "3px solid var(--color-gold)" }}>
                <div style={{ fontSize: "0.85rem", color: "var(--color-earth-soft)", marginBottom: "0.25rem", fontWeight: 600 }}>{item.label}</div>
                <div style={{ fontSize: "0.95rem", color: "var(--color-deep)", fontWeight: 500 }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

function Monuments() {
  const { t } = useLang();
  
  return (
    <section id="monuments" className="section">
      <ScrollReveal>
        <p className="section-label">04</p>
        <h2 className="section-title">{t.monuments.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      
      <ScrollReveal>
        <p className="about-text" style={{ whiteSpace: "pre-line", marginBottom: "2rem" }}>{renderText(t.monuments.intro)}</p>
      </ScrollReveal>
      
      <ScrollReveal>
        <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          {t.monuments.items.map((item: { name: string; description: string }, i: number) => (
            <div key={i} style={{ padding: "1.5rem", background: "#f8f9fa", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.05)" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--color-gold)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", fontWeight: "bold", marginBottom: "1rem" }}>
                {i + 1}
              </div>
              <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.05rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "0.75rem" }}>
                {item.name}
              </h4>
              <p style={{ fontSize: "0.9rem", color: "var(--color-earth-soft)", lineHeight: "1.6", whiteSpace: "pre-line" }}>{renderText(item.description)}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

function TimeSpaceContrast() {
  const { t } = useLang();
  return (
    <section className="section" style={{ background: "var(--color-cream)" }}>
      <ScrollReveal>
        <p className="section-label">05</p>
        <h2 className="section-title">{t.contrast.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <p className="about-text" style={{ whiteSpace: "pre-line", marginBottom: "3rem" }}>{renderText(t.contrast.intro)}</p>
      </ScrollReveal>

      {/* Historical Timeline */}
      <ScrollReveal>
        <div style={{ marginBottom: "4rem", position: "relative" }}>
          <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: "2px", background: "var(--color-gold)", transform: "translateX(-50%)", opacity: 0.3 }} className="timeline-line" />
          
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", position: "relative" }}>
            <div style={{ width: "45%", textAlign: "right", paddingRight: "2rem" }}>
              <h4 style={{ color: "var(--color-gold)", fontSize: "1.2rem", fontWeight: 700, margin: "0 0 0.5rem" }}>1987</h4>
              <p style={{ color: "var(--color-deep)", fontWeight: 600, margin: 0 }}>动工建造 (Construction Began)</p>
            </div>
            <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "var(--color-gold)", position: "absolute", left: "50%", transform: "translateX(-50%)", border: "4px solid var(--color-cream)" }} />
            <div style={{ width: "45%", paddingLeft: "2rem" }}>
              <p style={{ color: "var(--color-earth-soft)", fontSize: "0.9rem", margin: 0 }}>为纪念教皇即将来访，当地社区开始筹建这座巨大的纪念碑。</p>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem", position: "relative" }}>
            <div style={{ width: "45%", textAlign: "right", paddingRight: "2rem" }}>
              <p style={{ color: "var(--color-earth-soft)", fontSize: "0.9rem", margin: 0 }}>教皇若望·保禄二世访问科恰班巴，为纪念碑的建设带来了极大的精神鼓舞。</p>
            </div>
            <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "var(--color-gold)", position: "absolute", left: "50%", transform: "translateX(-50%)", border: "4px solid var(--color-cream)" }} />
            <div style={{ width: "45%", paddingLeft: "2rem" }}>
              <h4 style={{ color: "var(--color-gold)", fontSize: "1.2rem", fontWeight: 700, margin: "0 0 0.5rem" }}>1988</h4>
              <p style={{ color: "var(--color-deep)", fontWeight: 600, margin: 0 }}>教皇访问 (Pope's Visit)</p>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
            <div style={{ width: "45%", textAlign: "right", paddingRight: "2rem" }}>
              <h4 style={{ color: "var(--color-gold)", fontSize: "1.2rem", fontWeight: 700, margin: "0 0 0.5rem" }}>1994</h4>
              <p style={{ color: "var(--color-deep)", fontWeight: 600, margin: 0 }}>正式完工 (Completion)</p>
            </div>
            <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "var(--color-gold)", position: "absolute", left: "50%", transform: "translateX(-50%)", border: "4px solid var(--color-cream)" }} />
            <div style={{ width: "45%", paddingLeft: "2rem" }}>
              <p style={{ color: "var(--color-earth-soft)", fontSize: "0.9rem", margin: 0 }}>历时7年，由César和Wálter Terrazas Pardo兄弟设计的雕塑终于落成。</p>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
          <div>
            <div style={{ borderRadius: "8px", overflow: "hidden", border: "1px solid rgba(0,0,0,0.1)", marginBottom: "1rem" }}>
              <img src="/gallery/christ-of-the-concord-monument (2).jpg" alt={`${ENTITY.fullName} under construction, ${ENTITY.city}, ${ENTITY.country}`} loading="lazy" style={{ width: "100%", height: "auto", display: "block", filter: "grayscale(100%) sepia(20%)" }} />
            </div>
            <p style={{ textAlign: "center", fontSize: "0.95rem", color: "var(--color-earth-soft)", fontWeight: 600 }}>{t.contrast.before}</p>
          </div>
          <div>
            <div style={{ borderRadius: "8px", overflow: "hidden", border: "1px solid rgba(0,0,0,0.1)", marginBottom: "1rem" }}>
              <img src="/gallery/christ-of-the-concord-monument (1).jpg" alt={`${ENTITY.fullName} - Main view in ${ENTITY.city}, ${ENTITY.country}`} loading="lazy" style={{ width: "100%", height: "auto", display: "block" }} />
            </div>
            <p style={{ textAlign: "center", fontSize: "0.95rem", color: "var(--color-earth-soft)", fontWeight: 600 }}>{t.contrast.after}</p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

function Visiting() {
  const { t } = useLang();
  const cards = [
    { title: t.visiting.hours.title, content: t.visiting.hours.content, note: t.visiting.hours.note, icon: "🌅" },
    { title: t.visiting.price.title, content: t.visiting.price.content, note: t.visiting.price.note, icon: "🎟️" },
    { title: t.visiting.duration.title, content: t.visiting.duration.content, note: t.visiting.duration.note, icon: "🛡️" },
  ];

  return (
    <section id="visiting" style={{ background: "linear-gradient(180deg, var(--color-cream) 0%, #eee8dd 100%)" }}>
      <div className="section">
        <ScrollReveal>
          <p className="section-label">06</p>
          <h2 className="section-title">{t.visiting.title}</h2>
          <div className="section-divider" />
        </ScrollReveal>
        
        <ScrollReveal>
          <p className="about-text" style={{ whiteSpace: "pre-line", marginBottom: "3rem" }}>{renderText(t.visiting.intro)}</p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="info-grid">
            {cards.map((c, i) => (
              <div className="info-card" key={i}>
                <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{c.icon}</div>
                <div className="info-card-title">{c.title}</div>
                <div className="info-card-content" style={{ whiteSpace: "pre-line" }}>{renderText(c.content)}</div>
                <div className="info-card-note">{renderText(c.note)}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="bring-section" style={{ marginTop: "3rem" }}>
            <div className="bring-title">{t.visiting.tips.title}</div>
            <ul className="bring-list">
              {t.visiting.tips.items.map((item: string, i: number) => (
                <li key={i}>{renderText(item)}</li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <WeatherSection />
        </ScrollReveal>
      </div>
    </section>
  );
}

function Transportation() {
  const { t } = useLang();

  const sections = [
    {
      title: t.transportation.airport.title,
      content: t.transportation.airport.content,
      options: t.transportation.airport.options
    },
    ...(t.transportation.publicTransport ? [{
      title: t.transportation.publicTransport.title,
      content: t.transportation.publicTransport.content,
      options: t.transportation.publicTransport.options
    }] : []),
    ...(t.transportation.cycling ? [{
      title: t.transportation.cycling.title,
      content: t.transportation.cycling.content,
      options: []
    }] : []),
    {
      title: t.transportation.city.title,
      content: t.transportation.city.content,
      steps: t.transportation.city.steps
    }
  ];

  return (
    <section id="transportation" className="section">
      <ScrollReveal>
        <p className="section-label">07</p>
        <h2 className="section-title">{t.transportation.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div className="faq-list">
          {sections.map((sec, i) => (
            <div className="faq-item expanded" key={i}>
              <div
                className="faq-question"
                style={{ cursor: "default" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <span style={{ color: "var(--color-deep)", fontWeight: 600 }}>{sec.title}</span>
                </div>
              </div>
              <div className="faq-answer">
                <p style={{ whiteSpace: "pre-line", marginBottom: "1.5rem" }}>{renderText(sec.content)}</p>
                
                {sec.options && sec.options.length > 0 && (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1rem" }}>
                    {sec.options.map((opt: any, j: number) => (
                      <div key={j} style={{ padding: "1.5rem", background: "#fff", borderRadius: "10px", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 4px 12px rgba(0,0,0,0.03)", display: "flex", flexDirection: "column" }}>
                        <div style={{ marginBottom: "0.75rem" }}>
                          <strong style={{ color: "var(--color-deep)", fontSize: "1.1rem" }}>{opt.name}</strong>
                        </div>
                        {(opt.price || opt.time) && (
                          <div style={{ fontSize: "0.9rem", color: "var(--color-earth-soft)", display: "flex", gap: "1rem", marginBottom: "1rem" }}>
                            {opt.price && <span style={{ color: "var(--color-gold)", fontWeight: 600 }}>{opt.price}</span>}
                            {opt.time && <span>⏱️ {opt.time}</span>}
                          </div>
                        )}
                        {opt.description && (
                          <p style={{ fontSize: "0.95rem", color: "var(--color-earth)", marginBottom: "1rem", flexGrow: 1 }}>{renderText(opt.description)}</p>
                        )}
                        {opt.steps && opt.steps.length > 0 && (
                          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", background: "rgba(0,0,0,0.02)", padding: "1rem", borderRadius: "8px" }}>
                            {opt.steps.map((step: string, k: number) => (
                              <div key={k} style={{ fontSize: "0.85rem", color: "var(--color-earth-soft)", lineHeight: "1.5" }}>
                                • {renderText(step)}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {sec.steps && sec.steps.length > 0 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", background: "rgba(0,0,0,0.02)", padding: "1.25rem", borderRadius: "6px", marginTop: "1rem" }}>
                    {sec.steps.map((step: string, j: number) => (
                      <div key={j} style={{ fontSize: "0.9rem", color: "var(--color-earth-soft)", lineHeight: "1.5" }}>
                        • {renderText(step)}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
      
      <ScrollReveal>
        <div style={{ marginTop: "3rem", padding: "2rem", background: "rgba(0,0,0,0.02)", borderRadius: "12px", border: "1px solid rgba(0,0,0,0.05)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "1rem" }}>
            💡 {t.transportation.tips.title}
          </h3>
          <ul style={{ paddingLeft: "1.5rem", color: "var(--color-earth-soft)", lineHeight: "1.8" }}>
            {t.transportation.tips.items.map((tip: string, i: number) => (
              <li key={i}>{renderText(tip)}</li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </section>
  );
}

function Gallery() {
  const { t, locale } = useLang();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const galleryImages = galleryImagesData.map(
    (
      img: { src: string; webp?: string; thumbSrc?: string; thumbWebp?: string; width?: number; height?: number } | string
    ) => {
      const src = typeof img === "string" ? img : img.src;
      const webp = typeof img === "string" ? undefined : img.webp;
      const thumbSrc = typeof img === "string" ? img : img.thumbSrc || img.src;
      const thumbWebp = typeof img === "string" ? undefined : img.thumbWebp;
      const width = typeof img === "string" ? undefined : img.width;
      const height = typeof img === "string" ? undefined : img.height;
      return {
        src,
        webp,
        thumbSrc,
        thumbWebp,
        width,
        height,
        caption: {} as Record<string, string>,
        story: {} as Record<string, string>,
      };
    }
  );

  useEffect(() => {
    if (lightboxIndex !== null && galleryImages.length > 0) {
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setLightboxIndex(null);
        if (e.key === "ArrowRight") setLightboxIndex((i) => (i !== null ? (i + 1) % galleryImages.length : null));
        if (e.key === "ArrowLeft") setLightboxIndex((i) => (i !== null ? (i - 1 + galleryImages.length) % galleryImages.length : null));
      };
      window.addEventListener("keydown", handleKey);
      return () => window.removeEventListener("keydown", handleKey);
    }
  }, [lightboxIndex, galleryImages.length]);

  const currentImage = lightboxIndex !== null ? galleryImages[lightboxIndex] : null;
  const currentCaption = currentImage?.caption?.[locale] || "";
  const currentStory = currentImage?.story?.[locale] || "";

  // 图片 Alt 按语言给出关键词丰富的描述，未设置 caption 时生效
  const photoAlt = (idx: number): string => {
    const base =
      locale === "es"
        ? `${ENTITY.fullNameEs} en ${ENTITY.city}, Bolivia`
        : locale === "zh"
        ? `和谐基督纪念碑 - 玻利维亚${ENTITY.city}`
        : locale === "qu"
        ? `Cristo de la Concordia, ${ENTITY.city}, Bolivia`
        : `${ENTITY.fullName} in ${ENTITY.city}, Bolivia`;
    const suffix =
      locale === "es"
        ? `foto ${idx + 1}`
        : locale === "zh"
        ? `照片 ${idx + 1}`
        : locale === "qu"
        ? `rikuy ${idx + 1}`
        : `photo ${idx + 1}`;
    return `${base} - ${suffix}`;
  };

  return (
    <section id="gallery" className="section">
      <ScrollReveal>
        <p className="section-label">09</p>
        <h2 className="section-title">{t.gallery.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div className="gallery-grid">
          {galleryImages.map((item, i) => (
            <div className="gallery-item" key={i} onClick={() => setLightboxIndex(i)}>
              <picture>
                {item.thumbWebp && <source srcSet={item.thumbWebp} type="image/webp" />}
                <img
                  src={item.thumbSrc}
                  width={item.width}
                  height={item.height}
                  alt={item.caption?.[locale] || photoAlt(i)}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              {item.caption && (
                <div className="gallery-caption-overlay">
                  <p className="gallery-caption-text">{item.caption[locale] || item.caption.en || ""}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <figure className="gallery-dibujo">
          <div className="gallery-dibujo-header">
            <span aria-hidden="true">✏️</span> {t.gallery.drawingTitle}
          </div>
          <div className="gallery-dibujo-media">
            <img
              src="/cristo-de-la-concordia-dibujo.png"
              alt={t.gallery.drawingAlt}
              width={600}
              height={800}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="gallery-dibujo-caption">
            {t.gallery.drawingCaption}
          </figcaption>
        </figure>
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="google-maps-btn">
            {t.gallery.viewMore}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </ScrollReveal>
      {lightboxIndex !== null && galleryImages.length > 0 && (
        <div className="lightbox" onClick={() => setLightboxIndex(null)}>
          <button className="lightbox-close" onClick={() => setLightboxIndex(null)}>×</button>
          <button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length); }}>‹</button>
          <picture>
            {galleryImages[lightboxIndex].webp && (
              <source srcSet={galleryImages[lightboxIndex].webp} type="image/webp" />
            )}
            <img
              src={galleryImages[lightboxIndex].src}
              alt={currentCaption || photoAlt(lightboxIndex)}
              className="lightbox-img"
              decoding="async"
            />
          </picture>
          <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % galleryImages.length); }}>›</button>
          {(currentCaption || currentStory) && (
            <div className="lightbox-info">
              {currentCaption && <p className="lightbox-caption">{currentCaption}</p>}
              {currentStory && (
                <div className="lightbox-story">
                  {currentStory.split("\n").map((paragraph: string, idx: number) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function Reviews() {
  const { t } = useLang();

  return (
    <section id="reviews" className="section" style={{ background: "linear-gradient(180deg, var(--color-cream) 0%, #e8e2d6 100%)" }}>
      <ScrollReveal>
        <p className="section-label">10</p>
        <h2 className="section-title">{t.reviews.title}</h2>
        <p className="section-subtitle">{t.reviews.subtitle}</p>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div className="reviews-grid" style={{ marginBottom: "4rem" }}>
          {GOOGLE_REVIEWS.map((review, i) => (
            <div className="review-card" key={i}>
              <div className="review-header">
                <div className="review-avatar">{review.avatar}</div>
                <div className="review-info">
                  <div className="review-name">{review.name}</div>
                  <div className="review-date">{review.date}</div>
                </div>
                <div className="review-rating">
                  {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                </div>
              </div>
              <p className="review-text">{review.text}</p>
              <div className="review-source">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#4285F4"/>
                </svg>
                Google
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
      
      <ScrollReveal>
        <div style={{ background: "#fff", borderRadius: "12px", padding: "2.5rem", border: "1px solid rgba(0,0,0,0.05)", boxShadow: "0 10px 30px rgba(0,0,0,0.03)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "1rem", textAlign: "center" }}>
            {t.reviews.nearbyTitle}
          </h3>
          <p style={{ textAlign: "center", color: "var(--color-earth-soft)", marginBottom: "2rem" }}>{renderText(t.reviews.nearbyIntro)}</p>
          <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
            {t.reviews.nearbyItems.map((item: { name: string; description: string }, i: number) => (
              <div key={i} style={{ padding: "1.5rem", background: "rgba(0,0,0,0.02)", borderRadius: "8px" }}>
                <h4 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "0.5rem" }}>
                  📍 {item.name}
                </h4>
                <p style={{ fontSize: "0.9rem", color: "var(--color-earth-soft)", lineHeight: "1.5" }}>{renderText(item.description)}</p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
      
      <ScrollReveal>
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="google-maps-btn">
            {t.reviews.viewMore}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}

function FAQ() {
  const { t } = useLang();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const faqItems = t.faq.items;

  return (
    <section id="faq" className="section">
      <div className="section">
        <ScrollReveal>
        <p className="section-label">11</p>
        <h2 className="section-title">{t.faq.title}</h2>
          <p className="section-subtitle">{t.faq.subtitle}</p>
          <div className="section-divider" />
        </ScrollReveal>
        <ScrollReveal>
          <div className="faq-list">
            {faqItems.map((item: { question: string; answer: string }, i: number) => (
              <div className={`faq-item ${expandedIndex === i ? "expanded" : ""}`} key={i}>
                <button
                  className="faq-question"
                  onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
                >
                  <span style={{ color: "var(--color-deep)", fontWeight: 600 }}>{item.question}</span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`faq-icon ${expandedIndex === i ? "rotated" : ""}`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                {expandedIndex === i && (
                  <div className="faq-answer">
                    {item.answer.split("\n\n").map((paragraph: string, j: number) => (
                      <p key={j}>{renderText(paragraph)}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Location() {
  const { t } = useLang();
  return (
    <section id="location" className="section">
      <ScrollReveal>
        <p className="section-label">12</p>
        <h2 className="section-title">{t.location.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div className="location-section">
          <div className="location-map-wrapper">
            <div className="location-map-container">
              <iframe
                src={ENTITY.mapsEmbedSrc}
                width="800"
                height="600"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title={`${ENTITY.fullName} Location Map — ${ENTITY.city}, ${ENTITY.country}`}
              />
            </div>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="google-maps-btn maps-btn-fullwidth"
            >
              {t.location.openMaps}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          </div>
          <div className="location-info">
            <p className="location-address">{t.location.address}</p>
            <p className="location-how-to-visit">{t.location.howToVisit}</p>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="maps-link">
              {t.location.openMaps}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
            <p className="location-official">
              {t.location.officialText}{" "}
              <a href={OFFICIAL_TOURISM_URL} target="_blank" rel="noopener noreferrer">
                {t.location.officialLinkText}
              </a>
              .
            </p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

function SourcesSection() {
  const { t } = useLang();
  return (
    <section id="sources" className="section" style={{ background: "rgba(0,0,0,0.02)" }}>
      <ScrollReveal>
        <p className="section-label">13</p>
        <h2 className="section-title">{t.sources.title}</h2>
        <div className="section-divider" />
        <p className="about-text" style={{ marginBottom: "2rem" }}>{t.sources.intro}</p>
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
          {t.sources.items.map((item, i) => (
            <a
              key={i}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="source-card"
            >
              <h3 className="source-card-title">{item.name}</h3>
              <p className="source-card-desc">{item.description}</p>
              <span className="source-card-link">
                {item.url.replace(/^https?:\/\//, "").split("/")[0]}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}

function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="footer-nap">
        <p className="footer-nap-name">{ENTITY.fullName}</p>
        <p className="footer-nap-alt">{ENTITY.fullNameEs} · {ENTITY.shortName}</p>
        <address className="footer-nap-address">
          {ENTITY.streetAddress}, {ENTITY.city}, {ENTITY.province} {ENTITY.postalCode}, {ENTITY.country}
        </address>
        <a
          className="footer-nap-map"
          href={MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {ENTITY.latitude}, {ENTITY.longitude}
        </a>
      </div>
      <div className="footer-links">
        <p className="footer-links-title">{t.footer.linksTitle}</p>
        <div className="footer-links-grid">
          {t.footer.links.map((link: { name: string; url: string }, i: number) => (
            <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="footer-link-item">
              {link.name}
            </a>
          ))}
        </div>
      </div>
      <div className="footer-legal" style={{ maxWidth: "1100px", margin: "0 auto", padding: "1rem 2rem 0", textAlign: "center" }}>
        <Link href="/privacy" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.8rem", marginRight: "1.5rem" }}>
          Privacy Policy
        </Link>
        <Link href="/terms" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.8rem", marginRight: "1.5rem" }}>
          Terms of Service
        </Link>
        <Link href="/cookies" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: "0.8rem" }}>
          Cookie Settings
        </Link>
      </div>
      <p className="footer-text" style={{ marginTop: "2rem", fontSize: "0.9rem", fontWeight: 600, color: "var(--color-gold)" }}>
        {t.footer.callToAction}
      </p>
      <p className="footer-text" style={{ marginTop: "1rem", whiteSpace: "pre-line" }}>{t.footer.text}</p>
      <p className="footer-copyright">{t.footer.imageCopyright}</p>
    </footer>
  );
}

export default function Home(props: { params: Promise<{ locale: string }> }) {
  const params = React.use(props.params);
  const locale = nearbyLocale(params.locale);
  return (
    <LangProvider initialLocale={params.locale as "en" | "zh" | "es" | "qu"}>
      <StructuredData />
      <Nav locale={locale} />
      <Hero />
      <EntitySection />
      <History />
      <Recorrido />
      <Stories />
      <Architecture />
      <Monuments />
      <TimeSpaceContrast />
      <Visiting />
      <Transportation />
      <Amenities />
      <Gallery />
      <Reviews />
      <FAQ />
      <Location />
      <SourcesSection />
      <main>
        <section className="section" id="nearby" aria-labelledby="nearby-heading">
          <h2 className="section-title" id="nearby-heading">{nearbyCopy[locale].title}</h2>
          <p className="about-text">{nearbyCopy[locale].intro}</p>
          <ul className="nearby-list nearby-home-links">
            {nearbyHomeLinks.map(({ slug, names }) => (
              <li key={slug}><Link href={nearbyPath(params.locale, slug)}>{names[locale]}</Link></li>
            ))}
          </ul>
          <Link className="google-maps-btn" href={nearbyPath(params.locale)}>
            {nearbyCopy[locale].more}
          </Link>
        </section>
      </main>
      <Footer />
    </LangProvider>
  );
}