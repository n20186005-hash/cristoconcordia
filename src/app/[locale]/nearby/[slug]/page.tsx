import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NearbyFrame from "@/components/NearbyFrame";
import { pairedAttractions } from "@/lib/nearby-pairings";
import practicalCopy from "@/lib/nearby-practical.json";
import { visitCopy } from "@/lib/nearby-visit";
import { googleMapsRatings, nearbyAlternates, nearbyCopy, nearbyLocale, nearbyPath, nearbyPlaces, placeEntrance, placeMap, siteOrigin } from "@/lib/nearby";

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
  const v = visitCopy[locale];
  const entrance = copy.background ? placeEntrance(place) : undefined;
  const kind = place.kind as keyof typeof v.types;
  const practical = practicalCopy[kind][locale];
  const stayArea = place.stayArea as keyof typeof v.stay;
  const score = place.rating;
  const googleScore = googleMapsRatings[place.slug];
  const url = siteOrigin + nearbyPath(locale, place.slug);
  const schema = {
    "@context": "https://schema.org", "@type": "TouristAttraction", "@id": `${url}#attraction`,
    name: copy.title, alternateName: place.name, description: copy.intro, url, hasMap: map,
    address: { "@type": "PostalAddress", streetAddress: place.address, addressLocality: place.area, addressRegion: "Cochabamba", addressCountry: "BO" },
    ...(place.coordinates && { geo: { "@type": "GeoCoordinates", ...place.coordinates } }),
    ...(place.photo && { image: new URL(place.photo, siteOrigin).href }),
  };
  const related = nearbyPlaces.filter((item) => item.slug !== place.slug);
  const sameArea = related.filter((item) => item.area === place.area);
  const paired = related.find((item) => item.slug === pairedAttractions[place.slug]);
  const linked = [
    ...(paired ? [paired] : []),
    ...[...sameArea, ...related.filter((item) => item.area !== place.area)].filter((item) => item !== paired),
  ].slice(0, 4);
  const faq = [
    ...[place.address, copy.duration, copy.travel, copy.photo, `${copy.hours} ${copy.tickets}`, copy.background ? copy.route[1] : copy.highlight]
      .map((answer, index) => ({ question: [...t.questions, t.firstVisit][index], answer })),
    { question: copy.localQuestion, answer: copy.localAnswer },
    { question: v.noticeQuestion, answer: v.rules[kind] },
    practical,
    ...(copy.visitQuestion && copy.visitAnswer ? [{ question: copy.visitQuestion, answer: copy.visitAnswer }] : []),
  ];
  const formatScore = (rating: number | string, count: number | string) =>
    `${new Intl.NumberFormat(locale, { minimumFractionDigits: 1 }).format(Number(rating))}/5 · ${new Intl.NumberFormat(locale).format(Number(count))} ${v.reviews}`;
  const ratingLabel = score && formatScore(score.score, score.count);
  const googleLabel = googleScore && formatScore(googleScore.score, googleScore.count);
  const googleDate = googleScore && new Intl.DateTimeFormat(locale, {
    dateStyle: "medium", timeZone: "UTC",
  }).format(new Date(googleScore.checked));
  const mapLabel = locale === "zh" ? `${t.directions}${copy.title}` : `${t.directions} ${copy.title}`;
  const management = (
    <section className="nearby-management" aria-labelledby="management-heading">
      <h2 id="management-heading">{locale === "zh" ? `${t.aboutName}${copy.title}` : `${t.aboutName} ${copy.title}`}</h2>
      <p>{copy.management || t.contact}</p>
      {copy.background && <p>{copy.background}</p>}
      {place.managementSource && <a href={place.managementSource}>{t.management}</a>}
    </section>
  );
  return (
    <NearbyFrame locale={locale} slug={place.slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }} />
      <nav><a href={nearbyPath(locale)}>{t.title}</a></nav>
      <header className="nearby-detail-hero">
        <h1 className="section-title">{copy.title}</h1>
        <p className="about-text">{copy.tagline ?? copy.intro}</p>
        <p>{copy.hours} · {place.area}</p>
        {googleLabel && <p><a href={map}>{googleLabel} · Google Maps</a></p>}
        {score ? <p><a href={score.url}>{ratingLabel} · Tripadvisor</a></p> : !googleLabel && <p><a href={map}>{t.reviews}</a></p>}
        <a className="google-maps-btn" href={map}>{mapLabel}</a>
      </header>
      <section><h2>{v.explore}</h2><p>{copy.background ? copy.about : copy.intro}</p></section>
      <section><h2>{t.advice}</h2><p>{copy.advice}</p></section>
      <section><h2>{v.features}</h2><p>{copy.highlight}</p></section>
      {management}
      {place.photo && (
        <figure className={copy.background ? "nearby-figure nearby-figure-full" : "nearby-figure"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={place.photo} alt={`${copy.title} · ${place.area}`} width={place.photoWidth ?? 960} height={place.photoHeight ?? 540} />
          <figcaption><a href={place.photoSource}>{t.photography} · {place.photoProvider ?? "Wikimedia Commons"}{place.photoCredit && ` · ${place.photoCredit}`}</a></figcaption>
        </figure>
      )}
      <section>
        <h2>{t.facts}</h2>
        <table className="nearby-facts"><tbody>
          <tr><th scope="row">{v.name}</th><td lang="es">{place.name}</td></tr>
          <tr><th scope="row">{v.kind}</th><td>{v.types[kind]}</td></tr>
          <tr><th scope="row">{v.municipality}</th><td>{place.area}</td></tr>
          <tr><th scope="row">{v.region}</th><td>Cochabamba · {v.country}</td></tr>
          <tr><th scope="row">{t.location}</th><td lang="es">{place.address}</td></tr>
          <tr><th scope="row">{t.duration}</th><td>{copy.duration}</td></tr>
          <tr><th scope="row">{v.management}</th><td lang="es">{place.operator}</td></tr>
          <tr><th scope="row">{t.hours}</th><td>{copy.hours}</td></tr>
          <tr><th scope="row">{t.tickets}</th><td>{copy.tickets}</td></tr>
          {(googleLabel || ratingLabel) && <tr><th scope="row">{v.rating}</th><td>
            {googleLabel ? <a href={map}>{googleLabel} · Google Maps</a>
              : score && <a href={score.url}>{ratingLabel} · Tripadvisor</a>}
          </td></tr>}
          <tr><th scope="row">{v.directions}</th><td><a href={map}>{mapLabel}</a></td></tr>
        </tbody></table>
      </section>
      <section>
        <h2>{t.hours}</h2>
        <p>{copy.hours}</p>
        {place.visitSource && <a href={place.visitSource}>{v.visitSource}</a>}
      </section>
      <section><h2>{t.tickets}</h2><p>{copy.tickets}</p></section>
      <section><h2>{t.transport}</h2><p>{copy.travel}</p></section>
      <section>
        <h2>{t.highlights}</h2>
        {copy.about !== copy.intro && <p>{copy.about}</p>}
        {copy.localAnswer !== copy.about && <p>{copy.localAnswer}</p>}
      </section>
      <section><h2>{t.route}</h2><ol>{copy.route.map((step) => <li key={step}>{step}</li>)}</ol></section>
      <section><h2>{v.notice}</h2><p>{v.rules[kind]}</p></section>
      <section><h2>{t.photo}</h2><p>{copy.photo}</p></section>
      <section><h2>{t.stay}</h2><p>{v.stay[stayArea]}</p></section>
      <section>
        <h2>{t.reviewHeading}</h2>
        {score && <p><strong>{ratingLabel}</strong> · <a href={score.url}>{v.ratingSource}</a> · <time dateTime="2026-12-04">{v.snapshot}</time></p>}
        {googleScore && <p><strong>{googleLabel}</strong> · <a href={map}>Google Maps</a> · {googleScore.sourceUrl
          ? <a href={googleScore.sourceUrl}><time dateTime={googleScore.checked}>{googleDate}</time></a>
          : <time dateTime={googleScore.checked}>{googleDate}</time>}</p>}
        <p><a href={map}>{t.reviews}</a></p>
      </section>
      <section>
        <h2>{v.directions}</h2>
        <p lang="es">{place.address}</p>
        <p><a href={map}>{mapLabel}</a></p>
        {entrance && <p><a href={entrance}>{t.entrance} · {copy.title}</a></p>}
      </section>
      <section><h2>{t.faq}</h2><dl>{faq.map(({ question, answer }) => (
        <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>
      ))}
        {paired && (
          <div>
            <dt>{t.pairingQuestion}</dt>
            <dd><a href={nearbyPath(locale, paired.slug)}>{paired.content[locale].title}</a> · {paired.area}</dd>
          </div>
        )}
      </dl></section>
      <section><h2>{t.guide}</h2><a href={place.source}>{place.sourceName}</a></section>
      <section><h2>{t.more}</h2><ul className="nearby-list">{linked.map((item) => (
        <li key={item.slug}><a href={nearbyPath(locale, item.slug)}>{item.content[locale].title}</a></li>
      ))}</ul></section>
    </NearbyFrame>
  );
}
