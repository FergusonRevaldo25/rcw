import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom Website Packages and Services for Small Businesses",
  description:
    "Website design, e-commerce, ongoing support, and more — see exactly what's included at every RCW budget level.",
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

        <div className="grid gap-6 lg:grid-cols-3">
          {[
            { title: "Starter website", price: "From R5,000", body: "A one-page site with your services, contact details, WhatsApp link, and a design that works on phones and computers." },
            { title: "Business website", price: "From R12,000", body: "Up to five pages, a contact form, and space for services, photos, testimonials, or a map." },
            { title: "Booking or online shop", price: "From R22,000", body: "A booking flow or starter shop. We confirm the tools, payment costs, and exact scope in your quote." },
          ].map((offer) => (
            <article key={offer.title} className="gradient-ring rounded-2xl bg-[var(--color-bg-raised)] p-6">
              <h2 className="text-xl font-bold">{offer.title}</h2>
              <p className="mt-2 text-2xl font-bold gradient-text">{offer.price}</p>
              <p className="mt-3 text-sm text-[var(--color-muted)]">{offer.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <section>
            <h2 className="text-2xl font-bold mb-3">What every project includes</h2>
            <ul className="space-y-2 text-sm text-[var(--color-muted)]">
              <li>• A custom design for your business</li>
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
              For standard projects, pay 50% after approving the written quote to book the work. Pay the remaining 50% after reviewing the finished site and before it goes live. Larger projects may use different milestones, shown in the quote.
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
