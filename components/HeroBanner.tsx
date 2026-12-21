export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page relative pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-5xl font-bold leading-[1.05] mb-6">
            Websites designed to
            <br />
            your <span className="gradient-text">Standards</span>.
          </h1>
          <p className="mx-auto text-[var(--color-muted)] text-lg max-w-2xl mb-8">
            Choose a quick, shareable page or a custom website. RCW helps local
            businesses make it easy for customers to call, book, or get in touch.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#packages" className="btn-primary">
              See website packages
            </a>
            <a href="/work" className="btn-outline">
              See my work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
