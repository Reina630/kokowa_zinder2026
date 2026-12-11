import { createFileRoute, Link } from "@tanstack/react-router";
import { currentBout, finishedBouts, getWrestler, upcomingBouts } from "@/lib/kokowa-data";
import { PageTitle } from "@/components/PageTitle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/historique")({
  head: () => ({
    meta: [
      { title: "Historique — Kokowa Zinder 2026" },
      {
        name: "description",
        content: "Le programme des combats et les vainqueurs du Sabre National.",
      },
      { property: "og:title", content: "Historique — Kokowa Zinder 2026" },
      {
        property: "og:description",
        content: "Le programme des combats et les vainqueurs du Sabre National.",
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
      <PageTitle kicker="Programme" title="Historique">
        Le combat en cours, les prochains rendez-vous et les résultats du jour.
      </PageTitle>

      <Tabs defaultValue="live">
        <TabsList className="grid w-full grid-cols-3 gap-1">
          <TabsTrigger value="live" className="text-xs sm:text-sm">
            En cours
          </TabsTrigger>
          <TabsTrigger value="upcoming" className="text-xs sm:text-sm">
            À venir
          </TabsTrigger>
          <TabsTrigger value="finished" className="text-xs sm:text-sm">
            Terminés
          </TabsTrigger>
        </TabsList>

        <TabsContent value="live" className="mt-6">
          <LiveTab />
        </TabsContent>

        <TabsContent value="upcoming" className="mt-6 space-y-3">
          {upcomingBouts.length === 0 && (
            <EmptyState>Aucun affrontement programmé pour le moment.</EmptyState>
          )}
          {upcomingBouts.map((u) => (
            <UpcomingRow key={u.time} {...u} />
          ))}
        </TabsContent>

        <TabsContent value="finished" className="mt-6 space-y-3">
          {finishedBouts.length === 0 && <EmptyState>Aucun combat terminé pour le moment.</EmptyState>}
          {finishedBouts.map((f) => (
            <FinishedRow key={f.time} {...f} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function EmptyState({ children }: { children: string }) {
  return (
    <p className="rounded-2xl border border-primary/15 bg-card/60 p-4 text-center text-sm text-muted-foreground">
      {children}
    </p>
  );
}

function LiveTab() {
  const a = getWrestler(currentBout.a);
  const b = getWrestler(currentBout.b);
  if (!a || !b) return <EmptyState>Aucun combat en cours.</EmptyState>;
  return (
    <div className="rounded-2xl border-2 border-primary bg-card p-5 shadow-glow">
      <span className="inline-flex items-center gap-2 rounded-full bg-live px-3 py-1 text-xs font-bold uppercase tracking-widest text-foreground">
        <span className="h-2 w-2 animate-pulse rounded-full bg-foreground" /> {currentBout.round}
      </span>
      <p className="mt-3 font-display text-xl uppercase leading-tight sm:text-2xl">
        {a.name} <span className="text-accent">vs</span> {b.name}
      </p>
      <p className="text-sm text-muted-foreground">{currentBout.ring}</p>
      {/* <Link
        to="/score"
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-primary-foreground transition hover:opacity-90 sm:w-auto"
      >
        Suivre le direct et liker →
      </Link> */}
    </div>
  );
}

function FinishedRow({
  a,
  b,
  winner,
  time,
  how,
}: {
  a: string;
  b: string;
  winner: string;
  time: string;
  how: string;
}) {
  const wa = getWrestler(a),
    wb = getWrestler(b);
  const winnerName = getWrestler(winner)?.name.split(" ")[0];
  const cls = (id: string) =>
    winner === id ? "font-semibold text-foreground" : "text-muted-foreground line-through";
  return (
    <div className="rounded-2xl border border-primary/15 bg-card/60 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-lg text-gold">{time}</span>
        <span className="text-xs uppercase tracking-wider text-muted-foreground">{how}</span>
      </div>
      <p className="mt-1.5 min-w-0 truncate">
        <span className={cls(a)}>{wa?.name}</span>
        <span className="mx-2 text-accent">vs</span>
        <span className={cls(b)}>{wb?.name}</span>
      </p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-success">
        ✓ Victoire de {winnerName}
      </p>
    </div>
  );
}

function UpcomingRow({ a, b, time }: { a: string; b: string; time: string }) {
  const wa = getWrestler(a),
    wb = getWrestler(b);
  return (
    <div className="rounded-2xl border border-primary/15 bg-card/60 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-lg text-gold">{time}</span>
        <span className="rounded-full bg-accent/15 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-accent">
          À venir
        </span>
      </div>
      <p className="mt-1.5 min-w-0 truncate font-semibold">
        {wa?.name} <span className="mx-2 text-accent">vs</span> {wb?.name}
      </p>
    </div>
  );
}
