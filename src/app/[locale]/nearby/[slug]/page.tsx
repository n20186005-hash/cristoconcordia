import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NearbyFrame from "@/components/NearbyFrame";
import { nearbyAlternates, nearbyCopy, nearbyLocale, nearbyPath, nearbyPlaces, placeMap, siteOrigin } from "@/lib/nearby";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return nearbyPlaces.map(({ slug }) => ({ slug }));
}

async function getDetails(params: Props["params"]) {
  const { locale: rawLocale, slug } = await params;
  const locale = nearbyLocale(rawLocale);
  const place = nearbyPlaces.find((item) => item.slug === slug);
  if (!place) notFound();
  return { locale, place, t: nearbyCopy[locale], copy: place.content[locale] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, place, copy } = await getDetails(params);
  const url = siteOrigin + nearbyPath(locale, place.slug);
  const images = place.photo ? [{ url: place.photo, alt: copy.title }] : [];
  return {
    title: copy.title, description: copy.intro,
    alternates: { canonical: url, languages: nearbyAlternates(place.slug) },
    openGraph: { title: copy.title, description: copy.intro, url, type: "website", images },
    twitter: { title: copy.title, description: copy.intro, card: place.photo ? "summary_large_image" : "summary", images },
  };
}

export default async function NearbyDetail({ params }: Props) {
  const { locale, place, t, copy } = await getDetails(params);
  const map = placeMap(place);
  const url = siteOrigin + nearbyPath(locale, place.slug);
  const schema = {
    "@context": "https://schema.org", "@type": "TouristAttraction", "@id": `${url}#attraction`,
    name: copy.title, alternateName: place.name, description: copy.intro, url, hasMap: map,
    address: { "@type": "PostalAddress", addressLocality: place.area, addressRegion: "Cochabamba", addressCountry: "BO" },
    ...(place.photo && { image: new URL(place.photo, siteOrigin).href }),
  };
  const related = nearbyPlaces.filter((item) => item.slug !== place.slug);
  const sameArea = related.filter((item) => item.area === place.area);
  const linked = [...sameArea, ...related.filter((item) => item.area !== place.area)].slice(0, 4);
  const faqAnswers = [place.address, copy.duration, copy.travel, copy.photo, `${copy.hours} ${copy.tickets}`, copy.highlight];
  const mapLabel = locale === "zh" ? `${t.directions}${copy.title}` : `${t.directions} ${copy.title}`;
  return (
    <NearbyFrame locale={locale} slug={place.slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }} />
      <nav><a href={nearbyPath(locale)}>{t.title}</a></nav>
      <h1 className="section-title">{copy.title}</h1>
      <p className="about-text">{copy.intro}</p>
      <p>{copy.hours} · {place.area}</p>
      <a className="google-maps-btn" href={map}>{mapLabel}</a>
      <p><a href={map}>{t.reviews}</a></p>
      <section className="nearby-management">
        <h2>{locale === "zh" ? `${t.aboutName}${copy.title}` : `${t.aboutName} ${copy.title}`}</h2>
        <p>{copy.management || t.contact}</p>
        <p>{copy.about}</p>
        {place.managementSource && <a href={place.managementSource}>{t.management}</a>}
      </section>
      {place.photo && (
        <figure className="nearby-figure">
          {/* The local file is pre-sized before being added to the static export. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={place.photo} alt={`${copy.title} · ${place.area}`} width="960" height="540" />
          <figcaption><a href={place.photoSource}>{t.photography} · Wikimedia Commons</a></figcaption>
        </figure>
      )}
      <section><h2>{t.highlights}</h2><p>{copy.highlight}</p></section>
      <section><h2>{t.advice}</h2><p>{copy.advice}</p></section>
      <section>
        <h2>{t.facts}</h2>
        <table className="nearby-facts"><tbody>
          <tr><th scope="row">{t.location}</th><td>{place.address || place.area}</td></tr>
          <tr><th scope="row">{t.duration}</th><td>{copy.duration}</td></tr>
          <tr><th scope="row">{t.hours}</th><td>{copy.hours}</td></tr>
          <tr><th scope="row">{t.tickets}</th><td>{copy.tickets}</td></tr>
        </tbody></table>
      </section>
      <section><h2>{t.transport}</h2><p>{copy.travel}</p></section>
      <section><h2>{t.route}</h2><ol>{copy.route.map((step) => <li key={step}>{step}</li>)}</ol></section>
      <section><h2>{t.photo}</h2><p>{copy.photo}</p></section>
      <section><h2>{t.stay}</h2><p>{t.stayText}</p></section>
      <section><h2>{t.faq}</h2><dl>{[...t.questions, t.firstVisit].map((question, index) => (
        <div key={question}><dt>{question}</dt><dd>{faqAnswers[index]}</dd></div>
      ))}</dl></section>
      <section><h2>{t.reviewHeading}</h2><a href={map}>{t.reviews}</a></section>
      <section><h2>{t.location}</h2><p>{place.address}</p><a href={map}>{mapLabel}</a></section>
      <section><h2>{t.guide}</h2><a href={place.source}>{place.sourceName}</a></section>
      <section><h2>{t.more}</h2><ul className="nearby-list">{linked.map((item) => (
        <li key={item.slug}><a href={nearbyPath(locale, item.slug)}>{item.content[locale].title}</a></li>
      ))}</ul></section>
    </NearbyFrame>
  );
}
