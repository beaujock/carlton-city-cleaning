/**
 * Site-wide facts used for SEO: page titles, canonical URLs, the sitemap,
 * social share cards and the LocalBusiness structured data.
 *
 * Business details come from environment variables (see `.env.example`) so
 * the real values can be set in the hosting dashboard without a code change.
 * Anything left blank is simply left out of the structured data.
 */

const env = (name: string) => process.env[name]?.trim() ?? "";

function resolveSiteUrl() {
  const explicit = env("SITE_URL");
  if (explicit) return explicit;
  const vercel = env("VERCEL_PROJECT_PRODUCTION_URL");
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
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
  country: env("BUSINESS_COUNTRY"),
};

/** Cities or regions the business serves, comma separated in BUSINESS_SERVICE_AREAS. */
export const serviceAreas = env("BUSINESS_SERVICE_AREAS")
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

const where = businessAddress.city ? ` in ${businessAddress.city}` : "";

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
