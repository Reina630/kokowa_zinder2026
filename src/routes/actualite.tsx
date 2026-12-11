import { createFileRoute } from "@tanstack/react-router";
import { news } from "@/lib/kokowa-data";
import { PageTitle } from "@/components/PageTitle";

export const Route = createFileRoute("/actualite")({
  head: () => ({
    meta: [
      { title: "Actualité — Kokowa Zinder 2026" },
      { name: "description", content: "Les dernières nouvelles du Sabre National 2026 à Zinder." },
      { property: "og:title", content: "Actualité — Kokowa Zinder 2026" },
      {
        property: "og:description",
        content: "Les dernières nouvelles du Sabre National 2026 à Zinder.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Actualite,
});

function Actualite() {
  return (
    <div className="mx-auto max-w-5xl px-4">
      <PageTitle kicker=" " title="Actualité" />
      <div className="space-y-8">
        {news.map((n, i) => (
          <article
            key={n.id}
            className="grid overflow-hidden rounded-3xl border border-primary/20 bg-card shadow-card md:grid-cols-2"
          >
            <div
              className={`flex items-center justify-center bg-secondary/40 p-4 ${i % 2 === 1 ? "md:order-2" : ""}`}
            >
              <img
                src={n.img}
                alt=""
                loading="lazy"
                className="max-h-80 w-full rounded-xl object-contain md:max-h-full"
              />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                {n.tag} · {n.date}
              </p>
              <h2 className="mt-3 font-display text-3xl uppercase leading-tight">{n.title}</h2>
              <p className="mt-4 text-muted-foreground">{n.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
