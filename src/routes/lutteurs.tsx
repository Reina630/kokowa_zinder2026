import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { eliminatedWrestlerIds, wrestlers } from "@/lib/kokowa-data";
import { WrestlerCard } from "@/components/WrestlerCard";
import { PageTitle } from "@/components/PageTitle";

const PAGE_SIZE = 8;

// Filtre par région désactivé : désormais chaque lutteur combat en son propre
// nom, plus au nom d'une région. Conservé en commentaire au cas où ce mode
// reviendrait.
// const regions = ["Toutes", ...Array.from(new Set(wrestlers.map((w) => w.region)))];

export const Route = createFileRoute("/lutteurs")({
  head: () => ({
    meta: [
      { title: "Lutteurs — Kokowa Zinder 2026" },
      {
        name: "description",
        content: "Découvrez les lutteurs du Sabre National, leurs victoires, et likez vos favoris.",
      },
      { property: "og:title", content: "Lutteurs — Kokowa Zinder 2026" },
      {
        property: "og:description",
        content: "Découvrez les lutteurs du Sabre National, leurs victoires, et likez vos favoris.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Lutteurs,
});

function Lutteurs() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const list = [...wrestlers]
    .filter((w) => w.name.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => {
      const elimDiff =
        Number(eliminatedWrestlerIds.has(a.id)) - Number(eliminatedWrestlerIds.has(b.id));
      return elimDiff !== 0 ? elimDiff : b.wins - a.wins;
    });
  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = list.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  return (
    <div className="mx-auto max-w-7xl px-4">
      <PageTitle kicker="Sabre National 2026" title="Les lutteurs">
        Likez vos champions et suivez leur palmarès.
      </PageTitle>
      {/* Filtre par région désactivé : désormais chaque lutteur combat en son
      propre nom, plus au nom d'une région. Conservé en commentaire au cas où
      ce mode reviendrait.
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {regions.map((r) => (
          <Button variant="source" size="source" key={r} onClick={() => navigate({ to: ".", search: r === "Toutes" ? {} : { region: r } })}
            className={`rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-wider transition ${active === r ? "bg-gold text-primary-foreground" : "border border-primary/30 hover:bg-primary/10"}`}>
            {r}
          </Button>
        ))}
      </div>
      */}
      <div className="mb-10 flex justify-center">
        <Input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Rechercher un lutteur..."
          className="max-w-sm rounded-full px-5 py-2 text-center"
        />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {paginated.map((w) => (
          <WrestlerCard key={w.id} w={w} />
        ))}
      </div>
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <Button
            variant="source"
            size="source"
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
            className="rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wider border border-primary/30 hover:bg-primary/10 disabled:opacity-40"
          >
            Précédent
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Button
              variant="source"
              size="source"
              key={p}
              onClick={() => setPage(p)}
              className={`rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wider transition ${currentPage === p ? "bg-gold text-primary-foreground" : "border border-primary/30 hover:bg-primary/10"}`}
            >
              {p}
            </Button>
          ))}
          <Button
            variant="source"
            size="source"
            disabled={currentPage === totalPages}
            onClick={() => setPage(currentPage + 1)}
            className="rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wider border border-primary/30 hover:bg-primary/10 disabled:opacity-40"
          >
            Suivant
          </Button>
        </div>
      )}
    </div>
  );
}
