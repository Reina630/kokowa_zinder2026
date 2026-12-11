import { createFileRoute } from "@tanstack/react-router";
import sabre from "@/assets/sabre.webp";
import { history, gallery } from "@/lib/kokowa-data";
import { PageTitle } from "@/components/PageTitle";
import { PhotoCarousel } from "@/components/Carousel";

export const Route = createFileRoute("/historique")({
  head: () => ({
    meta: [
      { title: "Historique — Kokowa Zinder 2026" },
      { name: "description", content: "Les vainqueurs du Sabre National au fil des éditions." },
      { property: "og:title", content: "Historique — Kokowa Zinder 2026" },
      {
        property: "og:description",
        content: "Les vainqueurs du Sabre National au fil des éditions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Historique,
});

function Historique() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <PageTitle kicker="Le palmarès" title="Historique">
        Les détenteurs du sabre national, édition après édition.
      </PageTitle>
      <ol className="relative border-l-2 border-primary/30 pl-8 md:pl-12">
        {history.map((h, i) => (
          <li key={h.year} className="relative mb-8">
            <span className="absolute -left-[43px] top-4 flex h-6 w-6 items-center justify-center rounded-full bg-gold md:-left-[59px]" />
            <div
              className={`flex items-center gap-6 rounded-2xl border p-6 backdrop-blur ${i === 0 ? "border-primary/60 bg-primary/10 shadow-glow" : "border-primary/20 bg-card"}`}
            >
              <p className="font-display text-5xl text-gold md:text-6xl">{h.year}</p>
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-[0.2em] text-accent">
                  {h.edition}ᵉ édition · {h.city}
                </p>
                <p className="font-display text-2xl uppercase md:text-3xl">{h.champion}</p>
                <p className="text-sm text-muted-foreground">Région de {h.region}</p>
              </div>
              <img
                src={sabre}
                alt=""
                aria-hidden
                loading="lazy"
                className="hidden h-20 w-auto rotate-45 opacity-80 sm:block"
              />
            </div>
          </li>
        ))}
      </ol>
      <h2 className="mb-6 mt-16 text-center font-display text-4xl uppercase">En images</h2>
      <PhotoCarousel slides={[...gallery].reverse()} className="aspect-[16/9]" />
    </div>
  );
}
