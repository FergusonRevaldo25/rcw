"use client";

import { useState } from "react";

type Slide = {
  id: string;
  clientName: string;
  category: string;
  description: string;
  kind: "live" | "static";
  url: string;
};

const SLIDES: Slide[] = [
  {
    id: "retreat-rfc",
    clientName: "Retreat RFC",
    category: "Rugby club · client website",
    description: "A full website for a local rugby club, with the club information and updates supporters need.",
    kind: "live",
    url: "https://retreatrfc-full.vercel.app/",
  },
  {
    id: "avora-travel",
    clientName: "Avora Travel",
    category: "Travel · client website",
    description: "A travel website created for Avora Travel. Open the site to explore the live experience.",
    kind: "static",
    url: "https://www.avoratravel.co.za/",
  },
  {
    id: "cpi-performance",
    clientName: "CPI Performance",
    category: "Business website · client project",
    description: "A custom website built to present CPI Performance and its services.",
    kind: "live",
    url: "https://cpi-performance.vercel.app/",
  },
  {
    id: "corner-coffee",
    clientName: "Corner Coffee Co.",
    category: "Coffee shop · sample website",
    description: "A cafe concept with a welcoming menu and a simple way for customers to order.",
    kind: "live",
    url: "https://corner-coffee-silk.vercel.app/",
  },
  {
    id: "atlas-auto",
    clientName: "Atlas Auto Repair",
    category: "Mechanic · sample website",
    description: "A repair shop concept that helps drivers understand services and request a booking.",
    kind: "live",
    url: "https://atlas-auto-repair.vercel.app/",
  },
  {
    id: "bloom-and-co",
    clientName: "Bloom & Co Florist",
    category: "Florist · sample website",
    description: "A florist concept with a visual product catalogue and an online ordering journey.",
    kind: "live",
    url: "https://bloom-and-co-rho.vercel.app/",
  },
  {
    id: "riverside-dental",
    clientName: "Riverside Dental",
    category: "Dentist · sample website",
    description: "A dental practice concept that introduces treatments and makes it easy to request an appointment.",
    kind: "live",
    url: "https://riverside-dental-one.vercel.app/",
  },
];

export default function ClientSitesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "previous">("next");
  const active = SLIDES[activeIndex];

  function goTo(nextIndex: number, nextDirection: "next" | "previous") {
    setDirection(nextDirection);
    setActiveIndex((nextIndex + SLIDES.length) % SLIDES.length);
  }

  return (
    <section className="container-page border-t border-black/10 py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm uppercase tracking-widest text-[var(--color-muted)]">Client work and concepts</p>
          <h2 className="text-3xl font-bold md:text-4xl">Sites we&apos;ve built</h2>
        </div>
        <p className="max-w-sm text-sm text-[var(--color-muted)]">
          One project at a time. Explore the preview, see what it does, or open the full website.
        </p>
      </div>

      <div className="client-showcase-perspective mx-auto max-w-5xl">
        <article
          key={active.id}
          aria-live="polite"
          className={`client-showcase-card gradient-ring overflow-hidden rounded-2xl bg-[var(--color-bg-raised)] p-1.5 shadow-2xl client-showcase-enter-${direction}`}
        >
          <div className="overflow-hidden rounded-xl bg-[var(--color-bg)]">
            <div className="relative aspect-[16/9] min-h-56 overflow-hidden bg-[#161616] md:min-h-0">
              {active.kind === "live" ? (
                <iframe
                  key={active.id}
                  src={active.url}
                  title={`${active.clientName} website preview`}
                  loading="lazy"
                  scrolling="no"
                  className="absolute inset-0 h-full w-full border-0 bg-white"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1d2845] via-[#345269] to-[#bd8964] p-6 text-white md:p-10">
                  <div aria-hidden="true" className="absolute -right-12 -top-24 h-80 w-80 rounded-full border border-white/20" />
                  <div aria-hidden="true" className="absolute -right-2 -top-16 h-64 w-64 rounded-full border border-white/20" />
                  <p className="relative text-xs uppercase tracking-[0.25em] text-white/75">Travel · client website</p>
                  <div className="relative max-w-lg">
                    <p className="text-3xl font-bold md:text-5xl">Avora Travel</p>
                    <p className="mt-3 max-w-md text-sm text-white/85 md:text-base">A website designed to help travellers explore the services and plan their next journey.</p>
                    <p className="mt-5 text-xs uppercase tracking-widest text-white/60">Open the live site to explore</p>
                  </div>
                </div>
              )}
              <span className="pointer-events-none absolute inset-x-0 top-0 h-1 gradient-accent" aria-hidden="true" />
            </div>

            <div className="grid gap-5 p-5 md:grid-cols-[1fr_auto] md:items-center md:p-7">
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--color-muted)]">{active.category}</p>
                <h3 className="mt-1 text-2xl font-bold md:text-3xl">{active.clientName}</h3>
                <p className="mt-2 max-w-2xl text-sm text-[var(--color-muted)]">{active.description}</p>
              </div>
              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex w-fit items-center justify-center"
              >
                Open full website ↗
              </a>
            </div>
          </div>
        </article>
      </div>

      <div className="mx-auto mt-6 flex max-w-5xl items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1, "previous")}
          aria-label="Previous website"
          className="flex min-h-11 items-center gap-2 rounded-full border border-black/15 px-4 text-sm font-semibold transition hover:border-[var(--color-magenta)]"
        >
          <span aria-hidden="true">←</span><span className="hidden sm:inline">Previous</span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-2" aria-label={`Website ${activeIndex + 1} of ${SLIDES.length}`}>
          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(index, index >= activeIndex ? "next" : "previous")}
              aria-label={`Show ${slide.clientName}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all ${index === activeIndex ? "w-7 gradient-accent" : "w-2.5 bg-black/20 hover:bg-black/40"}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(activeIndex + 1, "next")}
          aria-label="Next website"
          className="flex min-h-11 items-center gap-2 rounded-full border border-black/15 px-4 text-sm font-semibold transition hover:border-[var(--color-magenta)]"
        >
          <span className="hidden sm:inline">Next</span><span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
