import Link from "next/link";
import { businessEmail, businessPhone, businessPhoneHref } from "@/lib/contact";
import { businessAddress, legalName, serviceAreas } from "@/lib/site";

/**
 * Site footer. Repeats the business name, phone and location on every page,
 * which keeps them consistent with the structured data and Google Business
 * Profile (a local SEO signal).
 */
export function SiteFooter() {
  const { street, city, region, postalCode } = businessAddress;
  const addressLine = [street, city, [region, postalCode].filter(Boolean).join(" ")]
    .filter(Boolean)
    .join(", ");

  return (
    <footer className="bg-navy py-10 text-sm text-sky">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <address className="space-y-1 not-italic">
          <p className="font-semibold text-white">{legalName}</p>
          {addressLine && <p>{addressLine}</p>}
          {businessPhone && (
            <p>
              <a href={businessPhoneHref} className="hover:text-white hover:underline">
                {businessPhone}
              </a>
            </p>
          )}
          {businessEmail && (
            <p>
              <a href={`mailto:${businessEmail}`} className="hover:text-white hover:underline">
                {businessEmail}
              </a>
            </p>
          )}
        </address>
        <div className="space-y-1 sm:text-right">
          {serviceAreas.length > 0 && <p>Serving {serviceAreas.join(", ")}</p>}
          <p>
            <Link href="/quote" className="font-semibold text-white hover:underline">
              Get a free quote
            </Link>
          </p>
          <p>© {legalName}</p>
        </div>
      </div>
    </footer>
  );
}
