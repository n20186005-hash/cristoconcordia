import type { Metadata } from "next";
import NearbyFrame from "@/components/NearbyFrame";
import { nearbyAlternates, nearbyCopy, nearbyLocale, nearbyPath, nearbyPlaces, siteOrigin } from "@/lib/nearby";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = nearbyLocale((await params).locale);
  const t = nearbyCopy[locale];
  const url = siteOrigin + nearbyPath(locale);
  return {
    title: t.title, description: t.intro,
    alternates: { canonical: url, languages: nearbyAlternates() },
    openGraph: { title: t.title, description: t.intro, url, type: "website" },
    twitter: { title: t.title, description: t.intro, card: "summary" },
  };
}

export default async function NearbyIndex({ params }: { params: Promise<{ locale: string }> }) {
  const locale = nearbyLocale((await params).locale);
  const t = nearbyCopy[locale];
  return (
    <NearbyFrame locale={locale}>
      <h1 className="section-title">{t.title}</h1>
      <p className="about-text">{t.intro}</p>
      <ul className="nearby-list">
        {nearbyPlaces.map((place) => (
          <li key={place.slug}>
            <a href={nearbyPath(locale, place.slug)}>{place.content[locale].title}</a>
          </li>
        ))}
      </ul>
    </NearbyFrame>
  );
}
