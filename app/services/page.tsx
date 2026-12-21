import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom Website Packages and Services for Small Businesses",
  description:
    "Compare six clear website packages, starting prices, payment options, timelines, and inclusions for your business.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Custom website design and development",
            serviceType: "Website design and development",
            description:
              "Custom websites, e-commerce, booking and contact forms, and ongoing support for local businesses.",
            provider: { "@id": "https://www.rcwonline.co.za/#organization" },
            areaServed: { "@type": "Country", name: "South Africa" },
            url: "https://www.rcwonline.co.za/services",
          }),
        }}
      />
      <section className="container-page py-20">
        <p className="text-sm text-[var(--color-muted)] mb-3 text-center">Clear prices and a clear plan</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">A website you can understand before you buy</h1>
        <p className="text-[var(--color-muted)] max-w-2xl mb-12 text-center mx-auto">
          Pick the closest starting point. We talk through what your business needs, then send a written quote listing the pages, features, timing, and full price. You approve that plan before any build work starts.
        </p>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[
            { title: "Quick Link", price: "From R500", timing: "2–3 business days", body: "One compact screen using an RCW layout, with your business name or logo, short introduction, WhatsApp and Instagram buttons, and one small text correction." },
            { title: "Mini Profile", price: "From R750", timing: "3–4 business days", body: "One scrolling page using an RCW layout, with your introduction, up to three services, WhatsApp and Instagram buttons, one photo you provide, and one small edit round." },
            { title: "Launch Card", price: "From R1,000", timing: "3–5 days", body: "One page using an RCW layout, with your name or logo, introduction, colours, up to three supplied photos, your full service and price list, WhatsApp and Instagram buttons, plus a Google Maps link. Includes one round of small edits." },
            { title: "Starter", price: "From R5,000", timing: "1–2 weeks", body: "A custom, mobile-ready one-page website with contact form, WhatsApp button, basic Google setup, and one round of edits." },
            { title: "Business", price: "From R12,000", timing: "2–4 weeks", body: "Up to five custom pages, contact and quote forms, WhatsApp, Google setup, and two rounds of edits." },
            { title: "Booking or Shop", price: "From R22,000", timing: "4–6 weeks", body: "Custom pages with an online booking calendar or product shop, payment setup, and a training walkthrough. Paid provider fees are separate." },
          ].map((offer) => (
            <article key={offer.title} className={`rounded-2xl p-6 ${offer.title === "Business" ? "gradient-ring bg-[#211522] text-white" : "border border-black/10 bg-[var(--color-bg-raised)]"}`}>
              <h2 className="text-xl font-bold">{offer.title}{offer.title === "Business" && <span className="ml-2 inline-block rounded-full gradient-accent px-2 py-1 align-middle text-[9px] text-white">MOST CHOSEN</span>}</h2>
              <p className="mt-2 text-2xl font-bold gradient-text">{offer.price}</p>
              <p className={`mt-1 text-xs ${offer.title === "Business" ? "text-white/60" : "text-[var(--color-muted)]"}`}>One-time build · ready in {offer.timing}</p>
              <p className={`mt-3 text-sm ${offer.title === "Business" ? "text-white/75" : "text-[var(--color-muted)]"}`}>{offer.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-black/10 bg-[var(--color-bg-raised)] p-5 md:p-6">
          <h2 className="text-xl font-bold mb-2">Start your Starter site for R1,000 today</h2>
          <p className="text-sm text-[var(--color-muted)]">
            Pay R1,000 to begin, then four monthly payments of R1,000. Your site stays live while payments are up to date. You own the website once it&apos;s fully paid. Domain and hosting are billed separately.
          </p>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <section>
            <h2 className="text-2xl font-bold mb-3">What every project includes</h2>
            <ul className="space-y-2 text-sm text-[var(--color-muted)]">
              <li>• A written plan showing the agreed pages and features</li>
              <li>• A layout that works on phones, tablets, and computers</li>
              <li>• Help connecting your chosen website address</li>
              <li>• A preview for you to check before launch</li>
              <li>• A final walkthrough and 30 days of fixes after launch</li>
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-3">What we need from you</h2>
            <p className="text-sm text-[var(--color-muted)]">
              Your business details, services and prices, contact information, logo if you have one, and any photos you want us to use. We help organize the information. If you need original copywriting, photography, or a logo made, we will list that separately in the quote.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-3">How payment works</h2>
            <p className="text-sm text-[var(--color-muted)]">
              For standard projects, pay 50% after approving the written quote to book the work and 50% after reviewing the finished site, before launch. The Starter payment plan is R1,000 to begin followed by four monthly payments of R1,000. Its site remains live while payments are current. Ownership transfers after full payment. Other milestone arrangements are written in your quote.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-bold mb-3">Costs outside the build</h2>
            <p className="text-sm text-[var(--color-muted)]">
              Your domain renews yearly. Hosting, paid booking or payment services, extra pages, and ongoing edits may also cost extra. These prices depend on the provider and what you need. We show them before you agree, and you keep control of your domain account.
            </p>
          </section>
        </div>

        <div className="mt-14 rounded-2xl border border-black/10 bg-[var(--color-bg-raised)] p-6 md:p-8">
          <h2 className="text-2xl font-bold mb-3">What your written quote will tell you</h2>
          <ol className="grid gap-3 text-sm text-[var(--color-muted)] sm:grid-cols-2">
            <li><strong className="text-[var(--color-fg)]">1. What you get.</strong> Pages, features, and what each one helps your customers do.</li>
            <li><strong className="text-[var(--color-fg)]">2. What we need from you.</strong> Your information, photos, and approvals.</li>
            <li><strong className="text-[var(--color-fg)]">3. What costs extra.</strong> Domain renewal, hosting, paid services, and out-of-scope requests.</li>
            <li><strong className="text-[var(--color-fg)]">4. When it is due.</strong> A timeline that starts when we have the deposit and your content.</li>
            <li><strong className="text-[var(--color-fg)]">5. What happens after launch.</strong> Walkthrough, 30-day fixes, and optional paid support.</li>
          </ol>
        </div>

        <div className="mt-12 text-center">
          <p className="text-[var(--color-muted)] mb-5">No technical knowledge needed. Tell us what you want customers to do, and we’ll explain the simplest way to build it.</p>
          <a href="/contact" className="btn-primary">Get a written quote</a>
        </div>
      </section>
    </>
  );
}
