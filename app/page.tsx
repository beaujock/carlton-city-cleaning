import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const services = [
  {
    title: "Home cleaning",
    text: "From a thorough spring clean to getting a place ready before you move in or spotless after you move out, we leave every room fresh. Selling or building? We make show homes and new builds shine for their first viewing.",
    image: "/images/home-cleaning.svg",
    alt: "Illustration of a sparkling clean house",
  },
  {
    title: "Business cleaning",
    text: "We keep offices hygienic, from banks and corporate headquarters to busy workplaces, and keep kitchens and canteens sanitized. We look after lodges and hotels between guests, clean gyms down to the equipment, and leave warehouses clean and organized.",
    image: "/images/business-cleaning.svg",
    alt: "Illustration of an office building with a mop and bucket",
  },
  {
    title: "Construction site cleaning",
    text: "Once the builders pack up, we move in. We clear away dust, debris and leftover materials, wipe down every surface and fixture, and scrub floors and windows so new builds and renovations are ready for handover, inspection or move-in day.",
    image: "/images/construction-cleaning.svg",
    alt: "Illustration of a newly built house with a crane, safety cone and broom",
  },
];

export default function Home() {
  return (
    <>
      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight text-navy sm:text-5xl">
            A cleaner city, one space at a time.
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg text-steel">
            <p>
              At home, we handle everything from a thorough spring clean to
              getting a place ready before you move in or spotless after you
              move out. Selling or building? We make show homes and new builds
              shine for their first viewing.
            </p>
            <p>
              For businesses, we keep offices hygienic, from banks and corporate
              headquarters to busy workplaces, sanitize kitchens and canteens,
              look after lodges and hotels between guests, clean gyms down to
              the equipment, and leave warehouses clean and organized.
            </p>
            <p>
              On construction sites, we step in once the work is done, clearing
              dust and debris so new builds and renovations are ready for
              handover. Whatever the size of the space, Carlton City Cleaning
              leaves it spotless.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-20 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="flex flex-col overflow-hidden rounded-2xl bg-mist ring-1 ring-sky"
            >
              <Image
                src={s.image}
                alt={s.alt}
                width={640}
                height={420}
                className="h-auto w-full"
              />
              <div className="flex-1 p-6 sm:p-8">
                <h2 className="text-2xl font-extrabold text-navy">{s.title}</h2>
                <p className="mt-3 text-steel">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-navy">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:flex md:items-center md:justify-between md:gap-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold text-white">
              No job too big, no detail too small.
            </h2>
            <p className="mt-4 text-lg text-sky">
              We take on large-scale cleaning projects and the clean-up after
              your event, as well as the details that make a space shine: deep
              carpet cleaning and streak-free windows and skylights.
            </p>
          </div>
          <Link
            href="/quote"
            className="mt-8 inline-block shrink-0 rounded-full bg-sunbeam px-6 py-3 font-semibold text-navy transition hover:bg-white md:mt-0"
          >
            Get a free quote
          </Link>
        </div>
      </section>
    </>
  );
}
