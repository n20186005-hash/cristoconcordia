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

type GoogleMapsRating = {
  score: number;
  count: number;
  checked: string;
  placeId?: string;
  mapUrl?: string;
  sourceUrl?: string;
};

export const googleMapsRatings: Readonly<Partial<Record<string, GoogleMapsRating>>> = googleMaps;

export function placeMap(place: NearbyPlace) {
  const placeName = [place.name, place.address, place.area, "Cochabamba", "Bolivia"].join(", ");
  const coordinates = place.coordinates;
  const isExpandedGuide = Boolean(place.content.es.background);
  const query = encodeURIComponent(coordinates && !isExpandedGuide ? `${coordinates.latitude},${coordinates.longitude}` : placeName);
  const rating = googleMapsRatings[place.slug];
  if (rating?.mapUrl) return rating.mapUrl;
  const placeId = rating?.placeId;
  const url = `https://www.google.com/maps/search/?api=1&query=${query}`;
  return placeId ? `${url}&query_place_id=${encodeURIComponent(placeId)}` : url;
}

export function placeEntrance(place: NearbyPlace) {
  const coordinates = place.coordinates;
  if (!coordinates) return undefined;
  const query = encodeURIComponent(`${coordinates.latitude},${coordinates.longitude}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}
