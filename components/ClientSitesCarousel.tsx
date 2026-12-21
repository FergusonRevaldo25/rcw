"use client";

import { FanCarousel } from "@/components/ui/card-fan-carousel";

type Slide = {
  id: string;
  clientName: string;
  category: string;
  // "live" = a real site you control, safe to embed via iframe.
// "demo" = no real deployed site yet, rendered as a static card.
// "static" = a real client project with an external site that cannot be
// previewed reliably inside an iframe, so show a branded card and direct link.
  kind: "live" | "demo" | "static";
  url?: string;
};

// Real clients go first. Add more entries here as you launch new sites —
// the carousel adjusts automatically to however many are in this array.
//
// IMPORTANT: only use kind: "live" for sites you actually deployed and
// control (Vercel/Netlify builds allow embedding by default). Do NOT point
// "live" at someone else's website — most real-world sites send a
// Content-Security-Policy `frame-ancestors` or X-Frame-Options header that
// blocks embedding outright, and the browser will refuse to render it (the
// card goes blank, or the console shows a "violates ... frame-ancestors"
// error). That's the site's own security setting, not a bug here. For
// anything without a live URL yet, use kind: "demo". For a real external
// client site that cannot be embedded, use kind: "static".
const SLIDES: Slide[] = [
  {
    id: "retreat-rfc",
    clientName: "Retreat RFC",
    category: "Rugby club · full website (live client)",
    kind: "live",
    url: "https://retreatrfc-full.vercel.app/",
  },
  {
    id: "avora-travel",
    clientName: "Avora Travel",
    category: "Travel · client website",
    kind: "static",
    url: "https://www.avoratravel.co.za/",
  },
  {
    id: "cpi-performance",
    clientName: "CPI Performance",
    category: "Business website · client project",
    kind: "live",
    url: "https://cpi-performance.vercel.app/",
  },
  {
    id: "corner-coffee",
    clientName: "Corner Coffee Co.",
    category: "Coffee shop · menu & ordering (sample site)",
    kind: "live",
    url: "https://corner-coffee-silk.vercel.app/",
  },
  {
    id: "atlas-auto",
    clientName: "Atlas Auto Repair",
    category: "Mechanic · service booking (sample site)",
    kind: "live",
    url: "https://atlas-auto-repair.vercel.app/",
  },
  {
    id: "bloom-and-co",
    clientName: "Bloom & Co Florist",
    category: "Florist · online ordering (sample site)",
    kind: "live",
    url: "https://bloom-and-co-rho.vercel.app/",
  },
  {
    id: "riverside-dental",
    clientName: "Riverside Dental",
    category: "Dentist · treatment booking (sample site)",
    kind: "live",
    url: "https://riverside-dental-one.vercel.app/",
  },
];

export default function ClientSitesCarousel() {
  return (
    <section className="container-page py-20 border-t border-black/10 overflow-x-hidden">
      <div className="mb-10">
        <h2 className="text-3xl font-bold">Sites we&apos;ve built</h2>
      </div>

      <FanCarousel
        items={SLIDES}
        cardWidth={340}
        cardHeight={210}
        autoplayMs={0}
        ariaLabel={(slide) => slide.clientName}
        caption={(slide) => (
          <>
            <p className="font-semibold">{slide.clientName}</p>
            <p className="text-sm text-[var(--color-muted)]">
              {slide.category}
            </p>
            {slide.kind === "static" && slide.url && (
              <a
                href={slide.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-sm font-semibold underline underline-offset-4"
              >
                Open Avora Travel ↗
              </a>
            )}
          </>
        )}
        renderCard={(slide, _index, isActive) => {
          // Only the active card actually loads its iframe. With 7 live
          // sites in this list, mounting all of them at once (regardless
          // of which one is showing) was the single biggest contributor
          // to page weight — each inactive card used to fetch an entire
          // separate website nobody was looking at yet.
          if (slide.kind === "live" && slide.url) {
            return (
              <div className="relative w-full h-full bg-[var(--color-bg-raised)] flex items-center justify-center">
                {isActive ? (
                  <>
                    {/* Rendered at 2.5x size then scaled to 40% so the
                        preview shows the whole page layout, not a
                        zoomed-in corner. */}
                    <iframe
                      src={slide.url}
                      title={slide.clientName}
                      loading="lazy"
                      scrolling="no"
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "250%",
                        height: "250%",
                        border: 0,
                        transform: "scale(0.4)",
                        transformOrigin: "0 0",
                        pointerEvents: "none",
                      }}
                    />
                    <a
                      href={slide.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${slide.clientName} in a new tab`}
                      className="absolute inset-0"
                    />
                  </>
                ) : (
                  // No network request at all until this card becomes
                  // active — just the name, so the fan still reads fine
                  // while scrolled past.
                  <p className="text-sm font-medium text-[var(--color-muted)] px-4 text-center">
                    {slide.clientName}
                  </p>
                )}
              </div>
            );
          }

          if (slide.kind === "static") {
            return (
              <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1d2845] via-[#345269] to-[#bd8964] p-5 text-white">
                <div aria-hidden="true" className="absolute -right-10 -top-16 h-48 w-48 rounded-full border border-white/20" />
                <div aria-hidden="true" className="absolute -right-4 -top-10 h-36 w-36 rounded-full border border-white/20" />
                <span className="relative text-[10px] uppercase tracking-[0.2em] text-white/75">Travel · client website</span>
                <div className="relative">
                  <p className="text-xl font-semibold">Avora Travel</p>
                  <p className="mt-1 text-xs text-white/80">Live preview unavailable in this card</p>
                </div>
              </div>
            );
          }

          // Static placeholder for demo entries with no live site yet.
          return (
            <div className="relative w-full h-full bg-[var(--color-bg-raised)] flex flex-col justify-end p-5 overflow-hidden">
              <span
                className="gradient-accent absolute top-0 left-0 right-0 h-1.5"
                aria-hidden="true"
              />
              <span className="absolute top-4 right-4 text-[10px] uppercase tracking-wide text-[var(--color-muted)] border border-black/10 rounded-full px-2 py-0.5">
                Demo
              </span>
              <p className="font-semibold">{slide.clientName}</p>
              <p className="text-sm text-[var(--color-muted)]">
                {slide.category}
              </p>
            </div>
          );
        }}
      />
    </section>
  );
}
