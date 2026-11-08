import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/Button";
import { PageHero } from "@/components/PageHero";
import { business, services } from "@/lib/services";

export const metadata: Metadata = {
  alternates: {
    canonical: `${business.url}/`,
  },
};

const proofs = [
  {
    icon: ShieldCheck,
    title: "Insured & vetted",
    text: "Background-checked team you can trust in your home or workplace.",
  },
  {
    icon: Sparkles,
    title: "Same checklist every visit",
    text: "Kitchens, baths, and floors get the same thorough pass each time.",
  },
  {
    icon: Clock,
    title: "On your schedule",
    text: "One-time cleans or recurring visits that fit Apopka life.",
  },
];

export default function HomePage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["CleaningService", "LocalBusiness"],
    "@id": `${business.url}/#organization`,
    name: business.name,
    url: `${business.url}/`,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    priceRange: "$$",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=2400&q=80",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Apopka",
      addressRegion: "FL",
      postalCode: "32703",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.6778,
      longitude: -81.5115,
    },
    areaServed: [
      {
        "@type": "City",
        name: "Apopka",
        sameAs: "https://en.wikipedia.org/wiki/Apopka,_Florida",
      },
      { "@type": "Place", name: "Hunt Club" },
      { "@type": "Place", name: "Rock Springs" },
      { "@type": "Place", name: "Errol Estate" },
      { "@type": "Place", name: "Piedmont" },
      { "@type": "Place", name: "Wekiwa Springs" },
      { "@type": "AdministrativeArea", name: "Orange County, FL" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Professional Cleaning Services",
      itemListElement: services.map((s, index) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.description,
          url: `${business.url}/services/${s.slug}`,
        },
        position: index + 1,
      })),
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${business.url}/#website`,
    url: `${business.url}/`,
    name: business.name,
    description:
      "Professional residential and commercial cleaning services in Apopka, FL.",
    publisher: {
      "@id": `${business.url}/#organization`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />

      <PageHero
        brand
        title="Local cleaning for Apopka homes and workplaces."
        subtitle={`Get a free quote and book a visit that fits your space in ${business.city}.`}
        image="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=2400&q=80"
        imageAlt="Cleaner caring for a bright Florida kitchen"
        primaryCta={{ label: "Get a free quote", href: "/quote" }}
        secondaryCta={{ label: "View services", href: "/services" }}
      />

      <section className="mist-wash border-b border-[var(--border)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3 md:px-8 md:py-20">
          {proofs.map((item, i) => (
            <div
              key={item.title}
              className={
                i === 0
                  ? "animate-fade-up"
                  : i === 1
                    ? "animate-fade-up-delay"
                    : "animate-fade-up-delay-2"
              }
            >
              <item.icon
                className="size-7 text-[var(--lagoon)]"
                strokeWidth={1.75}
                aria-hidden
              />
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--lagoon-ink)]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted-fg)]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-[var(--border)] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-12">
          <p className="max-w-3xl text-[var(--muted-fg)] leading-relaxed">
            Start with our{" "}
            <Link
              href="/services"
              className="font-semibold text-[var(--lagoon)] hover:underline"
            >
              cleaning services
            </Link>{" "}
            hub, read the{" "}
            <Link
              href="/guides/how-much-does-house-cleaning-cost-apopka-fl"
              className="font-semibold text-[var(--lagoon)] hover:underline"
            >
              Apopka house cleaning cost guide
            </Link>
            , or browse{" "}
            <Link
              href="/guides"
              className="font-semibold text-[var(--lagoon)] hover:underline"
            >
              all guides
            </Link>
            . Prefer email?{" "}
            <Link
              href="/contact"
              className="font-semibold text-[var(--lagoon)] hover:underline"
            >
              Contact us
            </Link>{" "}
            after you pick a scope.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lagoon)]">
              What we clean
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--lagoon-ink)] md:text-4xl">
              Cleaning for Apopka homes and businesses.
            </h2>
            <p className="mt-3 text-[var(--muted-fg)]">
              Open any service leaf below, or go to the{" "}
              <Link
                href="/services"
                className="font-semibold text-[var(--lagoon)] hover:underline"
              >
                full services list
              </Link>{" "}
              for side-by-side scopes and starting prices.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative block aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aqua)]"
              >
                <Image
                  src={service.heroImage}
                  alt={service.heroAlt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--lagoon-ink)]/90 via-[var(--lagoon-ink)]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                    {service.shortName}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-white/75">
                    {service.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[var(--aqua)] transition-gap duration-200 group-hover:gap-2">
                    Explore
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--muted-fg)]">
            {services.map((service) => (
              <li key={`text-${service.slug}`}>
                <Link
                  href={`/services/${service.slug}`}
                  className="font-semibold text-[var(--lagoon)] hover:underline"
                >
                  {service.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/services"
                className="inline-flex items-center gap-1 font-semibold text-[var(--lagoon)] hover:underline"
              >
                All services
                <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--lagoon)]">
              Local guides
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--lagoon-ink)] md:text-4xl">
              Planning a clean in Apopka?
            </h2>
            <p className="mt-3 text-[var(--muted-fg)]">
              The cost guide explains maintenance vs deep clean ranges. Then pick{" "}
              <Link
                href="/services/residential"
                className="font-semibold text-[var(--lagoon)] hover:underline"
              >
                residential
              </Link>
              ,{" "}
              <Link
                href="/services/deep-cleaning"
                className="font-semibold text-[var(--lagoon)] hover:underline"
              >
                deep cleaning
              </Link>
              , or another service and request a free quote.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/guides/how-much-does-house-cleaning-cost-apopka-fl"
              className="group inline-flex max-w-xl flex-col rounded-2xl border border-[var(--border)] bg-[var(--mist)] px-6 py-5 transition-colors duration-200 hover:border-[var(--aqua)]"
            >
              <span className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--lagoon-ink)]">
                How much does house cleaning cost in Apopka?
              </span>
              <span className="mt-1 text-sm text-[var(--muted-fg)]">
                2026 planning ranges by home size, deep vs maintenance, and what changes
                the quote.
              </span>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[var(--lagoon)]">
                Read the guide
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden
                />
              </span>
            </Link>
            <div className="flex flex-col gap-3">
              <Link
                href="/guides"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--lagoon)] hover:underline"
              >
                All cleaning guides
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--lagoon)] hover:underline"
              >
                Browse services hub
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--lagoon)] text-white">
        <div
          className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[var(--aqua)]/20 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 md:flex-row md:items-end md:justify-between md:px-8 md:py-24">
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold md:text-4xl">
              See your price before we show up.
            </h2>
            <p className="mt-3 text-white/75">
              Use the free quote calculator, then book a preferred date. We confirm the
              details and arrive ready.
            </p>
          </div>
          <Button href="/quote" variant="primary">
            Open quote calculator
          </Button>
        </div>
      </section>
    </>
  );
}
