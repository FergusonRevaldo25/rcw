"use client";

import Link from "next/link";
import { useState } from "react";
import { useSiteConfig } from "@/lib/site-config";

const PACKAGES = [
  {
    price: 5000,
    name: "Starter",
    fit: "For a new or small business that needs a clear online home.",
    pages: "One-page website",
    features: [
      "Custom look using your business colours",
      "Works on phones, tablets, and computers",
      "Contact details and WhatsApp link",
      "Key information set up so Google can understand your business",
      "Help connecting your domain",
    ],
    timing: "Usually 1–2 weeks",
  },
  {
    price: 12000,
    name: "Business",
    fit: "For a business that needs room to explain its services and build trust.",
    pages: "Up to five pages",
    features: [
      "Everything in Starter",
      "Contact form sent to your email",
      "Services, testimonials, or photo gallery",
      "Google Maps, if useful for your business",
      "Each page labelled clearly for Google and people sharing your site",
    ],
    timing: "Usually 2–4 weeks",
    popular: true,
  },
  {
    price: 22000,
    name: "Booking or shop",
    fit: "For a business that needs customers to book or buy online.",
    pages: "Custom page count and features",
    features: [
      "A booking flow or starter online shop",
      "Payments or booking tools where required",
      "Customer emails for key actions, if scoped",
      "A written plan for any extra systems needed",
      "Final features and price agreed before work",
    ],
    timing: "Usually 4–6 weeks",
  },
];

function formatRand(value: number) {
  return `R${value.toLocaleString("en-ZA")}`;
}

export default function BudgetBar() {
  const { tierLabel, update } = useSiteConfig();
  const [activeIndex, setActiveIndex] = useState(() => {
    const savedIndex = PACKAGES.findIndex((pkg) => pkg.name === tierLabel);
    return savedIndex >= 0 ? savedIndex : 0;
  });
  const activePackage = PACKAGES[activeIndex];
  const selected = tierLabel === activePackage.name;

  function choosePackage(pkg: (typeof PACKAGES)[number]) {
    update({
      budget: pkg.price,
      tierLabel: pkg.name,
      budgetFeatures: [pkg.pages, ...pkg.features],
    });
  }

  return (
    <div className="gradient-ring rounded-2xl bg-[var(--color-bg-raised)] p-6 md:p-8">
      <div className="mb-5">
        <p className="text-sm text-[var(--color-muted)]">Simple starting prices</p>
        <h2 className="mt-1 text-2xl font-bold">Choose the closest fit</h2>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          One-time build prices. Your written quote confirms the full price and what you get before you pay.
        </p>
      </div>

      <div
        className="overflow-hidden rounded-xl"
        aria-roledescription="carousel"
        aria-label="Website starting packages"
      >
        <div
          className="flex transition-transform duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${activeIndex * (100 / PACKAGES.length)}%)`, width: `${PACKAGES.length * 100}%` }}
        >
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.name}
              aria-label={`${pkg.name} package`}
              aria-roledescription="slide"
              className="w-1/3 shrink-0 rounded-xl border border-black/10 bg-[var(--color-bg)] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold">{pkg.name}</h3>
                    {pkg.popular && (
                      <span className="rounded-full gradient-accent px-2 py-0.5 text-[10px] font-semibold text-white">
                        MOST CHOSEN
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[var(--color-muted)]">{pkg.fit}</p>
                </div>
                <p className="whitespace-nowrap text-sm font-bold">From {formatRand(pkg.price)}</p>
              </div>

              <p className="mt-3 text-sm font-medium">{pkg.pages}</p>
              <p className="mt-1 text-xs text-[var(--color-muted)]">Usually ready in {pkg.timing.replace("Usually ", "")}, once we have your information and approval.</p>

              <details className="mt-3 text-sm">
                <summary className="w-fit cursor-pointer font-medium underline decoration-black/30 underline-offset-4">
                  See what’s included
                </summary>
                <ul className="mt-2 space-y-1.5 text-xs text-[var(--color-muted)]">
                  {pkg.features.map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
              </details>

              <button
                type="button"
                aria-pressed={tierLabel === pkg.name}
                onClick={() => choosePackage(pkg)}
                className="mt-4 min-h-10 rounded-full border border-black/15 px-4 text-sm font-semibold transition-colors hover:border-[var(--color-magenta)]"
              >
                {tierLabel === pkg.name ? "Selected" : "Choose this package"}
              </button>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <button
          type="button"
          aria-label="Previous package"
          onClick={() => setActiveIndex((index) => (index + PACKAGES.length - 1) % PACKAGES.length)}
          className="min-h-10 rounded-full border border-black/15 px-4 text-sm font-medium hover:border-black/30"
        >
          ← Previous
        </button>
        <div className="flex items-center gap-2" aria-label={`Package ${activeIndex + 1} of ${PACKAGES.length}`}>
          {PACKAGES.map((pkg, index) => (
            <button
              key={pkg.name}
              type="button"
              aria-label={`Show ${pkg.name} package`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${index === activeIndex ? "gradient-accent" : "bg-black/20"}`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next package"
          onClick={() => setActiveIndex((index) => (index + 1) % PACKAGES.length)}
          className="min-h-10 rounded-full border border-black/15 px-4 text-sm font-medium hover:border-black/30"
        >
          Next →
        </button>
      </div>

      {selected && (
        <div className="mt-4 rounded-xl border border-[var(--color-magenta)]/30 bg-[var(--color-bg)] p-4 transition-opacity duration-200">
          <p className="text-sm font-semibold">{activePackage.name} selected · from {formatRand(activePackage.price)}</p>
          <p className="mt-1 text-xs text-[var(--color-muted)]">Next, share your contact details and tell us what your business needs. We’ll send you a full written quote.</p>
          <Link href="/contact" className="btn-primary mt-3 inline-flex">
            Continue to get a quote
          </Link>
        </div>
      )}

      <p className="mt-5 border-t border-black/10 pt-4 text-xs text-[var(--color-muted)]">
        Domain renewal, hosting plans, paid booking or payment services, copywriting, photography, and extra features may cost extra. We explain any extra cost before you agree. No monthly care plan is required to request a quote.
      </p>
    </div>
  );
}
