import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About RCW, a Cape Town Website Design Studio",
  description:
    "Meet the independent developer behind RCW and learn how thoughtful, custom websites help local businesses earn trust and get enquiries.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    number: "01",
    title: "You work directly with me",
    description:
      "I handle your project from the first conversation to launch. You can ask questions, share feedback, and know who is working on your website.",
  },
  {
    number: "02",
    title: "Every page has a purpose",
    description:
      "The layout and content are planned around what your customers need to know and the next step you want them to take.",
  },
  {
    number: "03",
    title: "Clear options for different budgets",
    description:
      "The Launch Card uses a proven RCW layout to keep the entry price accessible. Other packages are custom-planned around your business.",
  },
];

export default function AboutPage() {
  return (
    <section className="container-page py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <header className="max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] gradient-text">
            About RCW
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Built personally for local businesses.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[var(--color-muted)] md:text-xl">
            RCW is an independent web studio focused on one goal: building
            websites that help local businesses get found, earn trust, and turn
            visitors into enquiries.
          </p>
        </header>

        <div className="mt-12 grid gap-10 border-t border-black/10 pt-10 md:mt-16 md:grid-cols-[0.75fr_1.25fr] md:gap-16 md:pt-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
              A personal working relationship
            </p>
            <h2 className="mt-3 text-2xl font-bold md:text-3xl">
              One person, from first chat to launch.
            </h2>
          </div>
          <div className="space-y-5 text-[var(--color-muted)] leading-relaxed">
            <p>
              I work directly with every client from start to finish. There are
              no hand-offs or confusing agency layers: you speak with the person
              planning and building your website.
            </p>
            <p>
              AI and automation tools are part of my workflow, but they don’t
              replace thoughtful design. A website should be shaped around your
              business, your customers, and the questions people need answered—not
              just made to look finished.
            </p>
            <p>
              The entry-level <strong className="text-[var(--color-fg)]">Launch Card</strong>{" "}
              uses a proven RCW layout to keep costs accessible. Every other
              package is planned and custom-built around what your business needs
              each page to do.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
          {principles.map((principle) => (
            <article
              key={principle.number}
              className="rounded-2xl border border-black/10 bg-[var(--color-bg-raised)] p-6"
            >
              <p className="text-sm font-bold gradient-text">{principle.number}</p>
              <h2 className="mt-4 text-xl font-bold">{principle.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                {principle.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-[#17151b] p-7 text-white shadow-xl md:mt-16 md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
            Real-world engineering behind your site
          </p>
          <h2 className="mt-3 max-w-2xl text-2xl font-bold md:text-3xl">
            Built with production experience in mind.
          </h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-white/75">
            I completed my NQF 5 in Information Technology (Software
            Development) at Eduvos in February 2026, and I plan to begin my
            Bachelor’s degree in 2027. Alongside RCW, I work full-time as an IT
            Systems Administrator &amp; Developer at Loot.co.za.
          </p>
          <p className="mt-4 max-w-3xl leading-relaxed text-white/75">
            Working with live production systems on AWS and Linux has taught me
            to think beyond appearance. I bring that experience to each project
            so your website is designed to load quickly, work reliably, and help
            customers take action when they need it.
          </p>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-black/10 p-6 sm:flex-row sm:items-center md:p-8">
          <div>
            <h2 className="text-xl font-bold">Have a project in mind?</h2>
            <p className="mt-1 text-sm text-[var(--color-muted)]">
              Tell me what your business needs and I’ll help you choose a clear next step.
            </p>
          </div>
          <a href="/contact" className="btn-primary inline-flex shrink-0">
            Get a quote
          </a>
        </div>
      </div>
    </section>
  );
}
