import { MetadataRoute } from 'next';
import { nearbyAlternates, nearbyLocales, nearbyPath, nearbyPlaces, siteOrigin } from '@/lib/nearby';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${process.env.CURRENT_SITE_DOMAIN || 'cristoconcordia.com'}`;

  const languages = {
    es: `${baseUrl}/es`,
    en: `${baseUrl}/en`,
    zh: `${baseUrl}/zh`,
    qu: `${baseUrl}/qu`,
  };

  const nearby = [undefined, ...nearbyPlaces.map((place) => place.slug)].flatMap((slug) =>
    nearbyLocales.map((locale) => ({
      url: siteOrigin + nearbyPath(locale, slug),
      alternates: { languages: nearbyAlternates(slug) },
    })),
  );

  return [
    ...nearby,
    {
      url: `${baseUrl}/es`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages,
      },
    },
    {
      url: `${baseUrl}/en`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages,
      },
    },
    {
      url: `${baseUrl}/zh`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      alternates: {
        languages,
      },
    },
    {
      url: `${baseUrl}/qu`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages,
      },
    },
  ];
}
