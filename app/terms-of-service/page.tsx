import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Design and Development Terms of Service",
  description: "The terms that apply when you work with RCW.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <section className="container-page py-20 max-w-3xl">
      <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
      <p className="text-sm text-[var(--color-muted)] mb-12">
        Last updated:{" "}
        {new Date().toLocaleDateString("en-ZA", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>

      <div className="space-y-10 text-[var(--color-fg)]">
        <div>
          <h2 className="text-xl font-bold mb-3">1. Our service</h2>
          <p className="text-[var(--color-muted)]">
            RCW designs and builds custom websites for local businesses. The
            features included in your build depend on the package or budget you
            agree to before work begins.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">2. Quotes</h2>
          <p className="text-[var(--color-muted)]">
            Prices shown on this website (including package starting prices) are
            indicative starting points, not binding quotes. A final price is
            only confirmed once we&apos;ve discussed your specific requirements
            directly.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">3. Payment</h2>
          <p className="text-[var(--color-muted)]">
            The build cost is a once-off fee agreed in the written quote. For
            standard projects, 50% is due after quote approval to book the work
            and 50% after review of the completed site before launch. Larger
            projects may use milestone payments stated in the quote. Domain
            renewal, hosting, paid third-party services, and post-launch work
            are separate costs and will be explained before you agree to them.
            For the R5,000 Starter package, an instalment option is available
            with R1,000 due to begin and four monthly payments of R1,000. Under
            that option, the site remains live while payments are up to date.
            Ownership transfers after the full build price is paid. The due
            dates and payment terms are recorded in the written quote.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">4. Revisions</h2>
          <p className="text-[var(--color-muted)]">
            The scope of revisions included is agreed with you before work
            begins. Changes beyond that agreed scope may incur an additional
            cost, which we&apos;ll always discuss with you first.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">5. Ownership</h2>
          <p className="text-[var(--color-muted)]">
            Once your website is paid for in full, it&apos;s yours. You own the final
            site and its content, subject to any third-party licenses (such as
            stock imagery) disclosed at the time.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">6. Liability</h2>
          <p className="text-[var(--color-muted)]">
            We aim to deliver a working, reliable website, but we can&apos;t
            guarantee uninterrupted uptime, since hosting and third-party
            services are outside our direct control. We&apos;re not liable for
            indirect or consequential losses arising from use of your website.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">7. Governing law</h2>
          <p className="text-[var(--color-muted)]">
            These terms are governed by the laws of South Africa.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-3">Contact</h2>
          <p className="text-[var(--color-muted)]">
            Questions about these terms? Email{" "}
            <a
              href="mailto:welcome@rcwonline.co.za"
              className="underline hover:text-[var(--color-fg)]"
            >
              welcome@rcwonline.co.za
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
