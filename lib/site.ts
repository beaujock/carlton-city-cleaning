/**
 * Site-wide facts used for SEO: page titles, canonical URLs, the sitemap,
 * social share cards and the LocalBusiness structured data.
 *
 * Business details come from environment variables (see `.env.example`) so
 * the real values can be set in the hosting dashboard without a code change.
 * Anything left blank is simply left out of the structured data.
 */

const env = (name: string, fallback = "") => process.env[name]?.trim() || fallback;

function resolveSiteUrl() {
  const explicit = env("SITE_URL");
  if (explicit) return explicit;
  // Local dev and Vercel preview builds keep their own origin; production uses the live domain.
  if (process.env.NODE_ENV !== "production") return "http://localhost:3000";
  if (process.env.VERCEL_ENV === "preview" && env("VERCEL_URL")) {
    return `https://${env("VERCEL_URL")}`;
  }
  return "https://www.carltoncitycleaning.com";
}

/** Public origin of the site, without a trailing slash, e.g. https://www.example.ca */
export const siteUrl = resolveSiteUrl().replace(/\/+$/, "");

export const siteName = "Carlton City Cleaning";
export const legalName = "Carlton City Cleaning Inc.";

export const businessAddress = {
  street: env("BUSINESS_STREET"),
  city: env("BUSINESS_CITY"),
  region: env("BUSINESS_REGION"),
  postalCode: env("BUSINESS_POSTAL_CODE"),
  country: env("BUSINESS_COUNTRY", "CA"),
};

/** Provinces or cities the business serves (primary first), comma separated in BUSINESS_SERVICE_AREAS. */
export const serviceAreas = env(
  "BUSINESS_SERVICE_AREAS",
  "Alberta, British Columbia, Saskatchewan",
)
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

/** Opening hours in schema.org format, separated by ";", e.g. "Mo-Fr 08:00-18:00; Sa 09:00-14:00". */
export const openingHours = env("BUSINESS_HOURS")
  .split(";")
  .map((s) => s.trim())
  .filter(Boolean);

/** Social profile URLs (Facebook, Instagram, Google Business Profile…), comma separated. */
export const socialProfiles = env("BUSINESS_SOCIAL_URLS")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

// Name the city if we have one, otherwise the primary service area (Alberta).
const primaryPlace = businessAddress.city || serviceAreas[0] || "";
const where = primaryPlace ? ` in ${primaryPlace}` : "";

export const siteTitle = `${siteName} | Home, Business & Construction Cleaning${where}`;

export const siteDescription = `Professional home, office and construction site cleaning${where}: move-in and move-out cleans, offices, hotels, gyms and post-construction clean-up. Free quotes.`;

export const services = [
  {
    name: "Home cleaning",
    description:
      "Spring cleans, move-in and move-out cleaning, and show home and new build cleaning.",
  },
  {
    name: "Business cleaning",
    description:
      "Office, bank, kitchen and canteen, hotel and lodge, gym and warehouse cleaning.",
  },
  {
    name: "Construction site cleaning",
    description:
      "Post-construction and renovation clean-up: dust, debris, surfaces, floors and windows.",
  },
  {
    name: "Specialty cleaning",
    description:
      "Large-scale projects, post-event clean-up, deep carpet cleaning, and window and skylight cleaning.",
  },
];
