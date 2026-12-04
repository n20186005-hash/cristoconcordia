import data from "./nearby-places.json";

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

export function placeMap(place: NearbyPlace) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([place.name, place.address, place.area, "Cochabamba", "Bolivia"].join(", "))}`;
}
