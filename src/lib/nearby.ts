import data from "./nearby-places.json";
import googleMaps from "./nearby-google-maps.json";

import { nearbyLocales, nearbyPath } from "./nearby-navigation";
export * from "./nearby-navigation";
export const siteOrigin = `https://${process.env.CURRENT_SITE_DOMAIN || "cristoconcordia.com"}`;
export const nearbyPlaces = data;
export type NearbyPlace = (typeof nearbyPlaces)[number];

export function nearbyAlternates(slug?: string) {
  return Object.fromEntries([...nearbyLocales, "x-default"].map((locale) => [
    locale, siteOrigin + nearbyPath(locale === "x-default" ? "es" : locale, slug),
  ]));
}

export const googleMapsRatings: Readonly<Partial<Record<string, (typeof googleMaps)[keyof typeof googleMaps]>>> = googleMaps;

export function placeMap(place: NearbyPlace) {
  const query = encodeURIComponent([place.name, place.address, place.area, "Cochabamba", "Bolivia"].join(", "));
  const placeId = googleMapsRatings[place.slug]?.placeId;
  const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
  return placeId ? `${url}&query_place_id=${encodeURIComponent(placeId)}` : url;
}
