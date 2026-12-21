"use client";

import Link from "next/link";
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
  const { budget, tierLabel, update } = useSiteConfig();

  function choosePackage(pkg: (typeof PACKAGES)[number]) {
    update({ budget: pkg.price, tierLabel: pkg.name, budgetFeatures: [pkg.pages, ...pkg.features] });
  }

  return (
    <div className="gradient-ring rounded-2xl bg-[var(--color-bg-raised)] p-6 md:p-8">
      <div className="mb-5">
        <p className="text-sm text-[var(--color-muted)]">Simple starting prices</p>
        <h2 className="mt-1 text-2xl font-bold">Choose the closest fit</h2>
        <p className="mt-2 text-sm text-[var(--color-muted)]">
          These are one-time website build prices. We confirm the exact features and total in writing before you pay.
        </p>
      </div>

      <div className="space-y-3">
        {PACKAGES.map((pkg) => {
          const selected = tierLabel === pkg.name;
          return (
            <div
              key={pkg.name}
              className={`rounded-xl border p-4 transition-colors ${
                selected
                  ? "border-[var(--color-magenta)] bg-[var(--color-bg)]"
                  : "border-black/10"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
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
                <p className="font-bold whitespace-nowrap">From {formatRand(pkg.price)}</p>
              </div>

              <p className="mt-3 text-sm font-medium">{pkg.pages}</p>
              <ul className="mt-2 space-y-1 text-xs text-[var(--color-muted)]">
                {pkg.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-[var(--color-muted)]">Typical timing: {pkg.timing}, once we have your content and approval.</p>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => choosePackage(pkg)}
                className={`mt-3 min-h-10 rounded-full px-4 text-sm font-semibold ${
                  selected ? "gradient-accent text-white" : "border border-black/15 hover:border-black/30"
                }`}
              >
                {selected ? "Selected" : "Choose this starting point"}
              </button>
            </div>
          );
        })}
      </div>

      <Link href="/contact" className="btn-primary mt-5 inline-flex">
        {budget ? `Ask about ${tierLabel}` : "Ask for a clear quote"}
      </Link>

      <p className="mt-5 border-t border-black/10 pt-4 text-xs text-[var(--color-muted)]">
        Domain renewal, hosting plans, paid booking or payment services, copywriting, photography, and extra features may cost extra. We explain any extra cost before you agree. No monthly care plan is required to request a quote.
      </p>
    </div>
  );
}
