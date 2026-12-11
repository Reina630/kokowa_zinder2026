import arene from "@/assets/arene-zinder.webp";

/** Arena watermark fixed behind every page. */
export function ArenaBackdrop({ strong = false }: { strong?: boolean }) {
  return (
    <div
      className={`arena-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden ${strong ? "arena-backdrop-projection" : ""}`}
      aria-hidden
    >
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--primary)_18%,transparent),transparent_60%)]" />
      <img
        src={arene}
        alt=""
        className={`arena-watermark absolute max-w-none mix-blend-luminosity ${strong ? "arena-watermark-projection" : "bottom-0 left-1/2 w-[140%] -translate-x-1/2 opacity-[0.09] md:w-full"}`}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background to-transparent" />
    </div>
  );
}
