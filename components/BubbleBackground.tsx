export default function BubbleBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <span
        className="lava-blob lava-blob-1 aspect-[1410/1115] -left-24 -top-16 w-[260px] max-w-none bg-contain bg-no-repeat opacity-50 sm:-left-32 sm:w-[360px] sm:opacity-60 lg:-left-40 lg:-top-24 lg:w-[520px] lg:opacity-80"
        style={{ backgroundImage: "url('/liquid_bubble.png')" }}
      />
      <span
        className="lava-blob lava-blob-2 aspect-[1410/1115] -right-24 bottom-[-8%] w-[260px] max-w-none bg-contain bg-no-repeat opacity-50 sm:-right-32 sm:w-[360px] sm:opacity-60 lg:-right-40 lg:bottom-[-10%] lg:w-[520px] lg:opacity-80"
        style={{ backgroundImage: "url('/liquid_bubble.png')" }}
      />
    </div>
  );
}
