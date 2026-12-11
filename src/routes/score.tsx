import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Heart, MonitorPlay, X } from "lucide-react";
import logo from "@/assets/kokowa-logo.webp";
import sabre from "@/assets/sabre.webp";
import {
  currentBout,
  finishedBouts,
  getWrestler,
  upcomingBouts,
  type Wrestler,
} from "@/lib/kokowa-data";
import { addRemoteLikes, useLikes } from "@/lib/likes-store";
import { LikeButton, fmt } from "@/components/LikeButton";
import { ArenaBackdrop } from "@/components/ArenaBackdrop";

export const Route = createFileRoute("/score")({
  head: () => ({
    meta: [
      { title: "Score — Kokowa Zinder 2026" },
      { name: "description", content: "Le combat en cours et les likes du public en direct." },
      { property: "og:title", content: "Score — Kokowa Zinder 2026" },
      {
        property: "og:description",
        content: "Le combat en cours et les likes du public en direct.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Score,
});

function Score() {
  const a = getWrestler(currentBout.a);
  const b = getWrestler(currentBout.b);
  const { counts } = useLikes();
  const [sec, setSec] = useState(0);
  const [proj, setProj] = useState(false);
  const enterProj = () => {
    setProj(true);
    document.documentElement.requestFullscreen?.().catch(() => {});
  };
  const exitProj = () => {
    setProj(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProj(false);
      if (e.shiftKey && e.key.toLowerCase() === "p") setProj((v) => !v);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  useEffect(() => {
    const t = setInterval(() => {
      setSec((s) => s + 1);
      // Simulated spectator likes until real-time data is connected.
      addRemoteLikes(currentBout.a, Math.floor(Math.random() * 4));
      addRemoteLikes(currentBout.b, Math.floor(Math.random() * 4));
    }, 1000);
    return () => clearInterval(t);
  }, []);
  if (!a || !b) return null;
  const ca = counts[a.id] ?? 0,
    cb = counts[b.id] ?? 0;
  const pct = ca + cb ? (ca / (ca + cb)) * 100 : 50;
  const mm = String(Math.floor(sec / 60)).padStart(2, "0"),
    ss = String(sec % 60).padStart(2, "0");
  if (proj)
    return (
      <Projection a={a} b={b} ca={ca} cb={cb} pct={pct} clock={`${mm}:${ss}`} onExit={exitProj} />
    );
  return (
    <div className="relative mx-auto max-w-5xl px-4 py-10">
      <Button
        variant="source"
        size="source"
        type="button"
        onClick={enterProj}
        aria-label="Mode projection"
        title="Mode projection"
        className="absolute right-2 top-2 rounded-full p-2 text-foreground opacity-10 transition-opacity hover:opacity-80 focus-visible:opacity-80"
      >
        <MonitorPlay className="h-4 w-4" />
      </Button>
      <h1 className="text-center font-display text-5xl uppercase md:text-6xl">Score</h1>
      <p className="mt-1 text-center text-muted-foreground">
        {currentBout.ring} · programme du jour
      </p>

      <SectionHeading className="mt-10">
        <span className="h-2 w-2 animate-pulse rounded-full bg-live" /> Combat en cours
      </SectionHeading>
      <section className="rounded-2xl border border-primary/30 bg-card p-4 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-live px-3 py-1 text-xs font-bold uppercase tracking-widest text-foreground">
            <span className="h-2 w-2 animate-pulse rounded-full bg-foreground" />{" "}
            {currentBout.round}
          </span>
          <span className="font-display text-lg tabular-nums text-muted-foreground">
            {mm}:{ss}
          </span>
        </div>
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2 sm:gap-4">
          <CompactFighter w={a} label="A" />
          <span className="mt-6 font-display text-base text-gold md:text-xl">VS</span>
          <CompactFighter w={b} label="B" />
        </div>
        <div className="mt-4 flex h-2 overflow-hidden rounded-full border border-primary/30">
          <div className="bg-gold transition-all duration-700" style={{ width: `${pct}%` }} />
          <div className="flex-1 bg-accent" />
        </div>
      </section>

      <SectionHeading className="mt-12">
        Combats terminés <span className="text-muted-foreground">({finishedBouts.length})</span>
      </SectionHeading>
      <div className="space-y-3">
        {finishedBouts.map((f) => (
          <FinishedRow key={f.time} {...f} />
        ))}
      </div>

      <SectionHeading className="mt-12">
        À venir <span className="text-muted-foreground">({upcomingBouts.length})</span>
      </SectionHeading>
      <div className="space-y-3">
        {upcomingBouts.map((u) => (
          <UpcomingRow key={u.time} {...u} />
        ))}
      </div>
    </div>
  );
}

function SectionHeading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={`mb-4 flex items-center gap-2 font-display text-xl uppercase tracking-wide ${className}`}
    >
      {children}
    </h2>
  );
}

function CompactFighter({ w, label }: { w: Wrestler; label: "A" | "B" }) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-1 text-center">
      <div className="relative">
        <img
          src={w.photo}
          alt={w.name}
          className="h-12 w-12 rounded-full border-2 border-primary object-cover sm:h-16 sm:w-16"
        />
        <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-primary-foreground sm:h-6 sm:w-6 sm:text-xs">
          {label}
        </span>
      </div>
      <p className="w-full truncate font-display text-xs uppercase leading-tight sm:text-base md:text-lg">
        {w.name}
      </p>
      <LikeButton id={w.id} className="px-2 py-1 text-xs" />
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

function Projection({
  a,
  b,
  ca,
  cb,
  pct,
  clock,
  onExit,
}: {
  a: Wrestler;
  b: Wrestler;
  ca: number;
  cb: number;
  pct: number;
  clock: string;
  onExit: () => void;
}) {
  const side = (w: Wrestler, n: number) => (
    <div className="projection-fighter flex min-w-0 flex-col items-center text-center">
      <img
        src={w.photo}
        alt={w.name}
        className="projection-photo rounded-full border-4 border-primary object-cover shadow-glow"
      />
      {/* Région masquée : chaque lutteur combat désormais en son nom propre. */}
      <h2 className="projection-name font-display uppercase leading-none">{w.name}</h2>
      <div className="projection-likes flex items-center">
        <Heart className="projection-heart fill-accent text-accent" />
        <span
          key={n}
          className="projection-count animate-bump font-display leading-none tabular-nums text-gold"
        >
          {fmt(n)}
        </span>
      </div>
    </div>
  );
  return (
    <div className="projection-screen fixed inset-0 z-[100] isolate flex flex-col">
      <ArenaBackdrop strong />
      <Button
        variant="source"
        size="source"
        type="button"
        onClick={onExit}
        aria-label="Quitter le mode projection"
        className="absolute right-3 top-3 rounded-full p-2 text-foreground opacity-10 transition-opacity hover:opacity-80"
      >
        <X className="h-5 w-5" />
      </Button>
      <div className="projection-header grid items-center">
        <img src={logo} alt="Kokowa Zinder 2026" className="projection-logo w-auto" />
        <div className="projection-heading flex flex-col items-center">
          <p className="projection-edition font-display uppercase text-primary">
            Sabre National · Zinder 2026
          </p>
          <div className="projection-status flex items-center gap-3 rounded-full bg-live font-bold uppercase">
            <span className="h-[1.6vh] w-[1.6vh] animate-pulse rounded-full bg-foreground" /> En
            direct · {currentBout.round}
          </div>
        </div>
        <p className="projection-clock font-display leading-none tabular-nums">{clock}</p>
      </div>
      <div className="projection-match grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center">
        {side(a, ca)}
        <div className="projection-versus text-center">
          <div className="projection-emblems">
            <img src={sabre} alt="" aria-hidden="true" className="projection-sabre" />
            <p className="projection-vs font-display text-gold">VS</p>
          </div>
          <p className="projection-ring uppercase text-muted-foreground">{currentBout.ring}</p>
        </div>
        {side(b, cb)}
      </div>
      <div className="projection-bar flex shrink-0 overflow-hidden rounded-full border border-primary/40">
        <div className="bg-gold transition-all duration-700" style={{ width: `${pct}%` }} />
        <div className="flex-1 bg-accent" />
      </div>
      <p className="projection-footer text-center uppercase text-muted-foreground">
        Likez votre lutteur sur kokowa · {currentBout.ring}
      </p>
    </div>
  );
}
