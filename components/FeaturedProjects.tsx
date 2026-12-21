const projects = [
  { name: "Corner Coffee Co.", type: "Cafe · booking site", video: "/v1.mp4" },
  {
    name: "Atlas Auto Repair",
    type: "Mechanic · service booking",
    video: "/v2.mp4",
  },
  {
    name: "Bloom & Co Florist",
    type: "Retail · online ordering",
    video: "/v3.mp4",
  },
  {
    name: "Riverside Dental",
    type: "Healthcare · appointment booking",
    video: "/v4.mp4",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="container-page py-20 border-t border-black/10">
      <div className="flex items-baseline justify-between mb-12">
        <h2 className="text-3xl font-bold">CODING</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((project) => (
          <details
            key={project.name}
            className="group rounded-xl border border-black/10 bg-[var(--color-bg-raised)] aspect-[4/3] overflow-hidden relative"
          >
            <summary className="absolute inset-0 z-10 flex cursor-pointer list-none flex-col justify-end bg-gradient-to-t from-black/85 via-black/20 to-transparent p-4 text-white marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-white group-open:hidden">
              <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-lg backdrop-blur" aria-hidden="true">
                ▶
              </span>
              <span className="font-semibold">{project.name}</span>
              <span className="text-xs text-white/75">{project.type} · Play preview</span>
            </summary>
            <video
              src={project.video}
              controls
              muted
              playsInline
              preload="none"
              aria-label={`${project.name} website build preview`}
              className="absolute inset-0 h-full w-full object-cover"
            >
              <track
                kind="captions"
                srcLang="en"
                label="No spoken audio"
                src="/captions-empty.vtt"
                default
              />
            </video>
          </details>
        ))}
      </div>
    </section>
  );
}
