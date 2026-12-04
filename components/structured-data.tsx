import { businessEmail, businessPhone } from "@/lib/contact";
import {
  businessAddress,
  legalName,
  openingHours,
  serviceAreas,
  services,
  siteDescription,
  siteName,
  siteUrl,
  socialProfiles,
} from "@/lib/site";

/** Drop empty strings, empty arrays and empty objects so we never publish blank facts. */
function prune<T>(value: T): T | undefined {
  if (Array.isArray(value)) {
    const items = value.map(prune).filter((v) => v !== undefined);
    return (items.length ? items : undefined) as T | undefined;
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value)
      .map(([k, v]) => [k, prune(v)] as const)
      .filter(([, v]) => v !== undefined);
    const hasFacts = entries.some(([k]) => k !== "@type");
    return (hasFacts ? Object.fromEntries(entries) : undefined) as T | undefined;
  }
  return value === "" ? undefined : value;
}

/**
 * LocalBusiness + WebSite JSON-LD for the whole site. Google uses this for the
 * business knowledge panel and local results.
 */
export function StructuredData() {
  const business = {
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#business`,
    name: siteName,
    legalName,
    description: siteDescription,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/brand/logo-stacked.svg`,
    image: `${siteUrl}/opengraph-image`,
    telephone: businessPhone,
    email: businessEmail,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessAddress.street,
      addressLocality: businessAddress.city,
      addressRegion: businessAddress.region,
      postalCode: businessAddress.postalCode,
      addressCountry: businessAddress.country,
    },
    areaServed: serviceAreas.map((name) => ({ "@type": "AdministrativeArea", name })),
    openingHours,
    sameAs: socialProfiles,
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.description },
    })),
  };

  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteName,
    url: `${siteUrl}/`,
    publisher: { "@id": `${siteUrl}/#business` },
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [prune(business), prune(website)],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
