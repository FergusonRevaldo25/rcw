"use client";

import Link from "next/link";
import { useSiteConfig } from "@/lib/site-config";

const PACKAGES = [
  {
    name: "Quick Link",
    price: 500,
    timing: "2–3 business days",
    fit: "For someone who needs one simple link for customers to contact them.",
    features: [
      "One compact screen using a reusable RCW layout",
      "Your business name or logo and a short introduction",
      "WhatsApp and Instagram buttons",
      "One small text correction before publishing",
    ],
  },
  {
    name: "Mini Profile",
    price: 750,
    timing: "3–4 business days",
    fit: "For a small service business that needs a little more room to introduce itself.",
    features: [
      "One scrolling page using a reusable RCW layout",
      "Your business name, short intro, and up to three services",
      "WhatsApp and Instagram buttons",
      "One photo you provide and one small edit round",
    ],
  },
  {
    name: "Launch Card",
    price: 1000,
    timing: "3–5 days",
    fit: "For a side business that needs one clean link to share on WhatsApp, Instagram, and Facebook.",
    features: [
      "One longer page using an RCW layout",
      "Your logo or business name, short introduction, colours, and up to three supplied photos",
      "Your full service list and prices",
      "WhatsApp button and Google Maps location link",
      "One round of small edits",
    ],
  },
  {
    name: "Starter",
    price: 5000,
    timing: "1–2 weeks",
    fit: "For a small business ready for a custom website that brings in calls and messages.",
    features: [
      "Custom one-page website with sections for your business",
      "Works on phones, tablets, and computers",
      "Contact form sent to your email and WhatsApp button",
      "Basic Google setup",
      "One round of edits after you review the preview",
    ],
    paymentPlan: true,
  },
  {
    name: "Business",
    price: 12000,
    timing: "2–4 weeks",
    fit: "For a growing business that needs room to explain its services and build trust.",
    features: [
      "Up to five custom pages: Home, About, Services, Work, and Contact",
      "Works on phones, tablets, and computers",
      "Contact and quote forms, plus WhatsApp",
      "Google visibility setup",
      "Two rounds of edits after you review the previews",
    ],
    popular: true,
  },
  {
    name: "Booking or Shop",
    price: 22000,
    timing: "4–6 weeks",
    fit: "For a business that wants customers to book appointments or buy online.",
    features: [
      "Custom page count to suit your business",
      "Online booking calendar or product shop",
      "Payment setup with a provider such as Yoco or PayFast",
      "Booking or order emails, where supported by the chosen service",
      "A training walkthrough so you know how to use your site",
    ],
  },
];

function formatRand(value: number) {
  return `R${value.toLocaleString("en-ZA")}`;
}

export default function BudgetBar() {
  const { tierLabel, update } = useSiteConfig();

  function choosePackage(pkg: (typeof PACKAGES)[number]) {
    update({ budget: pkg.price, tierLabel: pkg.name, budgetFeatures: pkg.features });
  }

  return (
    <section id="packages" className="container-page py-14 md:py-20">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-widest gradient-text">Simple starting prices</p>
        <h2 className="mt-2 text-3xl font-bold md:text-4xl">Choose what fits your business</h2>
        <p className="mt-3 text-[var(--color-muted)]">
          Choose the option that fits your budget today. Your written quote confirms the exact total and what&apos;s included before you pay.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {PACKAGES.map((pkg) => {
          const selected = tierLabel === pkg.name;
          const isBusiness = pkg.name === "Business";

          return (
            <article
              key={pkg.name}
              className={`relative flex flex-col rounded-2xl p-5 text-white shadow-xl ${
                isBusiness
                  ? "gradient-ring bg-[#211522] shadow-[0_0_30px_rgba(225,48,108,0.2)]"
                  : "border border-white/10 bg-[#17151b]"
              } ${selected ? "ring-2 ring-[var(--color-magenta)]" : ""}`}
            >
              {pkg.popular && (
                <span className="absolute -top-3 left-5 rounded-full gradient-accent px-3 py-1 text-[10px] font-bold tracking-wide">
                  MOST CHOSEN
                </span>
              )}

              <div className="mb-3 flex items-start justify-between gap-2">
                <h3 className="text-xl font-bold">{pkg.name}</h3>
                {isBusiness && <span className="h-2.5 w-2.5 shrink-0 rounded-full gradient-accent shadow-[0_0_14px_rgba(225,48,108,0.8)]" aria-hidden="true" />}
              </div>
              <p className="text-2xl font-bold">From {formatRand(pkg.price)}</p>
              <p className="mt-1 text-xs text-white/60">One-time build · ready in {pkg.timing}</p>
              {pkg.paymentPlan && (
                <p className="mt-2 inline-flex w-fit rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-white">
                  Or R1,000 × 5 months
                </p>
              )}

              <p className="mt-4 min-h-12 text-sm text-white/75">{pkg.fit}</p>

              <details className="mt-3 border-t border-white/10 pt-3 text-sm">
                <summary className="w-fit cursor-pointer font-semibold text-white underline decoration-white/40 underline-offset-4">
                  See what&apos;s included
                </summary>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-white/75">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span className="gradient-text" aria-hidden="true">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </details>

              <button
                type="button"
                aria-pressed={selected}
                onClick={() => choosePackage(pkg)}
                className={`mt-5 min-h-11 w-full rounded-full px-4 text-sm font-bold transition ${
                  isBusiness
                    ? "gradient-accent text-white hover:brightness-110"
                    : "border border-white/25 text-white hover:border-white/60 hover:bg-white/5"
                }`}
              >
                {selected ? "Package selected" : "Choose this package"}
              </button>
              {selected && (
                <Link href="/contact" className="btn-primary mt-3 inline-flex justify-center">
                  Continue to get a quote
                </Link>
              )}
            </article>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-black/10 bg-[var(--color-bg-raised)] p-5 md:p-6">
        <p className="text-sm text-[var(--color-fg)]">
          <strong>On a tight budget?</strong> Start your Starter website for <strong>R1,000 today</strong>, then pay the remaining four monthly payments of R1,000. Your site stays live while payments are up to date. You own the finished website once it&apos;s fully paid. Domain and hosting are billed separately.
        </p>
      </div>

      <p className="mt-4 text-xs text-[var(--color-muted)]">
        Domain name and yearly renewal, hosting, paid booking or payment tools, copywriting, professional photos, and features outside the agreed plan are quoted separately. We confirm every extra cost before you agree, so there are no surprise bills.
      </p>
    </section>
  );
}
