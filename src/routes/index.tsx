import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import sabre from "@/assets/sabre.webp";
import croix from "@/assets/croix.webp";
import { gallery, wrestlers, supportersPhoto } from "@/lib/kokowa-data";
import { useEffect, useState } from "react";
import { WrestlerCard } from "@/components/WrestlerCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kokowa Zinder 2026 — Nouvelle ère, nouveau code" },
      {
        name: "description",
        content:
          "La plateforme de référence pour la lutte traditionnelle nigérienne. Suivez vos lutteurs et soutenez vos champions.",
      },
      { property: "og:title", content: "Kokowa Zinder 2026 — Nouvelle ère, nouveau code" },
      {
        property: "og:description",
        content:
          "La plateforme de référence pour la lutte traditionnelle nigérienne. Suivez vos lutteurs et soutenez vos champions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const top = [...wrestlers].sort((a, b) => b.wins - a.wins).slice(0, 4);
  return (
    <>
      <Hero />

      <section className="mx-auto mt-4 grid max-w-7xl grid-cols-2 gap-4 px-4 md:grid-cols-4">
        {[
          ["47", "Éditions"],
          ["1", "Seul pays"],
          ["80", "Lutteurs engagés"],
          ["5", "Jours de combats"],
        ].map(([n, l]) => (
          <div
            key={l}
            className="rounded-2xl border border-primary/20 bg-card p-6 text-center backdrop-blur"
          >
            <p className="font-display text-5xl text-gold">{n}</p>
            <p className="mt-1 text-sm uppercase tracking-wider text-muted-foreground">{l}</p>
          </div>
        ))}
      </section>

      {/* <section className="mx-auto mt-20 max-w-7xl px-4">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
              Les favoris
            </p>
            <h2 className="font-display text-4xl uppercase md:text-5xl">Champions à suivre</h2>
          </div>
          <Link to="/lutteurs" className="shrink-0 font-semibold text-primary hover:underline">
            Tous les lutteurs →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {top.map((w, i) => (
            <WrestlerCard key={w.id} w={w} rank={i + 1} />
          ))}
        </div>
      </section> */}

      <section className="mx-auto mt-20 grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2">
        <img
          src={supportersPhoto}
          alt="Supporters dans les tribunes"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-3xl object-cover shadow-card"
        />
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            Soutenez vos champions
          </p>
          <h2 className="mt-2 font-display text-4xl uppercase md:text-5xl">
            Votre like compte en direct
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Pendant chaque combat, les likes du public s'affichent en direct sur l'écran géant de
            l'arène Langa Langa. Choisissez votre lutteur et faites monter le compteur.
          </p>
          <Link
            to="/score"
            className="mt-6 inline-block rounded-full bg-accent px-7 py-3 font-bold uppercase tracking-wider text-accent-foreground"
          >
            Combat en cours
          </Link>
        </div>
      </section>
    </>
  );
}

function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % gallery.length), 5000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="home-cover relative isolate overflow-hidden">
      {gallery.map((g, n) => (
        <img
          key={g.src}
          src={g.src}
          alt={g.caption}
          fetchPriority={n === 0 ? "high" : "low"}
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-[opacity,transform] duration-[1500ms] ease-out ${n === i ? "scale-105 opacity-100" : "scale-100 opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-background/40" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-background to-transparent" />

      <div className="home-cover-content mx-auto flex max-w-7xl flex-col items-center justify-center px-4 text-center">
        <div className="home-title-decoration">
          <img
            src={sabre}
            alt=""
            aria-hidden="true"
            width={142}
            height={500}
            className="home-title-sabre"
          />
          <h1 className="home-title font-sans font-bold uppercase">
            <span className="home-title-brand">Kokowa</span>
            <span className="home-title-edition">Zinder 2026</span>
          </h1>
          <img
            src={croix}
            alt=""
            aria-hidden="true"
            width={249}
            height={400}
            className="home-title-cross"
          />
        </div>
        <p className="home-cover-slogan font-semibold text-primary">Nouvelle ère, nouveau code</p>
        <p className="home-cover-description text-foreground/90">
          La plateforme de référence pour la lutte traditionnelle nigérienne.
          <br className="hidden sm:block" /> Suivez vos lutteurs préférés et soutenez vos champions.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button
            asChild
            variant="source"
            size="source"
            className="rounded-md bg-accent px-7 py-4 font-bold uppercase text-accent-foreground transition hover:bg-accent/90"
          >
            <Link to="/score">Voir les scores</Link>
          </Button>
          <Button
            asChild
            variant="source"
            size="source"
            className="rounded-md border border-foreground/70 px-7 py-4 font-bold uppercase transition hover:bg-foreground/10"
          >
            <Link to="/lutteurs">Découvrir les lutteurs</Link>
          </Button>
        </div>

        <div className="absolute inset-x-4 bottom-4 flex flex-col items-center gap-2">
          <div className="flex gap-2">
            {gallery.map((g, n) => (
              <Button
                variant="source"
                size="source"
                key={g.src}
                type="button"
                aria-label={`Image ${n + 1}`}
                onClick={() => setI(n)}
                className={`h-1 transition-all ${n === i ? "w-10 bg-accent" : "w-5 bg-foreground/40"}`}
              />
            ))}
          </div>
          <p className="text-sm uppercase tracking-widest text-foreground/80">
            {gallery[i]?.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
