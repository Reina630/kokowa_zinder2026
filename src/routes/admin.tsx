import { createFileRoute } from "@tanstack/react-router";
import { useState, type ChangeEvent } from "react";
import { Heart, ShieldOff, ShieldCheck, Trash2, User as UserIcon } from "lucide-react";
import { eliminatedWrestlerIds, wrestlers as siteWrestlers } from "@/lib/kokowa-data";
import { resetAllLikes } from "@/lib/likes-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageTitle } from "@/components/PageTitle";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Administration — Kokowa Zinder 2026" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Admin,
});

type AdminWrestler = {
  id: string;
  name: string;
  nickname: string;
  photo: string;
  wins: number;
  losses: number;
  eliminated: boolean;
};

type BoutStatus = "upcoming" | "live" | "finished";

type AdminBout = {
  id: string;
  aId: string;
  bId: string;
  round: string;
  ring: string;
  time: string;
  status: BoutStatus;
  winnerId?: string;
  how?: string;
};

const uid = () => Math.random().toString(36).slice(2, 10);

// Même liste que sur l'accueil et la page Lutteurs, pour rester cohérent.
const seedWrestlers: AdminWrestler[] = siteWrestlers.map((w) => ({
  id: w.id,
  name: w.name,
  nickname: w.nickname,
  photo: w.photo,
  wins: w.wins,
  losses: w.losses,
  eliminated: eliminatedWrestlerIds.has(w.id),
}));

const seedBouts: AdminBout[] = [
  {
    id: "b1",
    aId: "salissou",
    bId: "souley",
    round: "Quart de finale",
    ring: "Arène Langa Langa",
    time: "16:30",
    status: "upcoming",
  },
  {
    id: "b2",
    aId: "ibrahim",
    bId: "aboubacar",
    round: "Quart de finale",
    ring: "Arène Langa Langa",
    time: "17:10",
    status: "upcoming",
  },
  {
    id: "b3",
    aId: "kadri",
    bId: "issaka",
    round: "Demi-finale",
    ring: "Arène Langa Langa",
    time: "14:00",
    status: "finished",
    winnerId: "kadri",
    how: "Chute au sol",
  },
];

function Admin() {
  const [wrestlers, setWrestlers] = useState<AdminWrestler[]>(seedWrestlers);
  const [bouts, setBouts] = useState<AdminBout[]>(seedBouts);

  const getWrestler = (id: string) => wrestlers.find((w) => w.id === id);
  const removeWrestler = (id: string) => setWrestlers((ws) => ws.filter((w) => w.id !== id));
  const toggleEliminated = (id: string) =>
    setWrestlers((ws) => ws.map((w) => (w.id === id ? { ...w, eliminated: !w.eliminated } : w)));

  const live = bouts.find((b) => b.status === "live");
  const upcoming = bouts.filter((b) => b.status === "upcoming");
  const finished = bouts.filter((b) => b.status === "finished");

  const startBout = (id: string) =>
    setBouts((bs) => bs.map((b) => (b.id === id ? { ...b, status: "live" } : b)));

  const finishBout = (id: string, winnerId: string, how: string) =>
    setBouts((bs) =>
      bs.map((b) => (b.id === id ? { ...b, status: "finished", winnerId, how } : b)),
    );

  return (
    <div className="mx-auto max-w-5xl px-4 pb-20">
      <PageTitle kicker="Interne" title="Administration" />

      <div className="mb-8 flex items-center justify-between gap-3 rounded-2xl border border-primary/15 bg-card/60 p-4">
        <div>
          <p className="font-semibold">Compteurs de likes</p>
          <p className="text-xs text-muted-foreground">
            Remet tous les lutteurs à 0 like (les likes simulés du public continuent ensuite).
          </p>
        </div>
        <Button
          variant="source"
          size="source"
          type="button"
          onClick={() => {
            if (window.confirm("Réinitialiser le compteur de likes de tous les lutteurs à 0 ?")) {
              resetAllLikes();
            }
          }}
          className="flex shrink-0 items-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-xs font-bold uppercase tracking-wider transition hover:bg-primary/10"
        >
          <Heart className="h-4 w-4" /> Réinitialiser les likes
        </Button>
      </div>

      <Tabs defaultValue="wrestlers">
        <TabsList className="mx-auto flex w-full max-w-md">
          <TabsTrigger value="wrestlers" className="flex-1">
            Lutteurs
          </TabsTrigger>
          <TabsTrigger value="bouts" className="flex-1">
            Affrontements
          </TabsTrigger>
        </TabsList>

        <TabsContent value="wrestlers" className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl uppercase tracking-wide">
              Lutteurs <span className="text-muted-foreground">({wrestlers.length})</span>
            </h2>
            <AddWrestlerDialog onAdd={(w) => setWrestlers((ws) => [...ws, w])} />
          </div>
          {wrestlers.length === 0 ? (
            <p className="rounded-2xl border border-primary/15 bg-card/60 p-4 text-sm text-muted-foreground">
              Aucun lutteur pour le moment.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {wrestlers.map((w) => (
                <article
                  key={w.id}
                  className="flex items-center gap-3 rounded-2xl border border-primary/20 bg-card p-4"
                >
                  {w.photo ? (
                    <img
                      src={w.photo}
                      alt={w.name}
                      className="h-14 w-14 shrink-0 rounded-full border-2 border-primary object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-primary/40 bg-secondary text-muted-foreground">
                      <UserIcon className="h-6 w-6" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold uppercase tracking-wider text-primary">
                      {w.nickname}
                    </p>
                    <p className="truncate font-display text-lg uppercase leading-tight">
                      {w.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {w.wins} victoires · {w.losses} défaites
                    </p>
                    <span
                      className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${w.eliminated ? "bg-destructive/15 text-destructive" : "bg-success/15 text-success"}`}
                    >
                      {w.eliminated ? "Éliminé" : "En lice"}
                    </span>
                  </div>
                  <div className="flex shrink-0 flex-col gap-1">
                    <Button
                      variant="source"
                      size="source"
                      type="button"
                      aria-label={w.eliminated ? `Réintégrer ${w.name}` : `Éliminer ${w.name}`}
                      title={w.eliminated ? "Réintégrer" : "Éliminer — il n'est plus en lice"}
                      onClick={() => toggleEliminated(w.id)}
                      className={`rounded-full p-2 transition ${w.eliminated ? "text-muted-foreground hover:text-success" : "text-muted-foreground hover:text-destructive"}`}
                    >
                      {w.eliminated ? (
                        <ShieldCheck className="h-4 w-4" />
                      ) : (
                        <ShieldOff className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="source"
                      size="source"
                      type="button"
                      aria-label={`Supprimer ${w.name}`}
                      onClick={() => removeWrestler(w.id)}
                      className="rounded-full p-2 text-muted-foreground transition hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="bouts" className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl uppercase tracking-wide">Affrontements</h2>
            <AddBoutDialog wrestlers={wrestlers} onAdd={(b) => setBouts((bs) => [...bs, b])} />
          </div>

          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            En cours
          </h3>
          {live ? (
            <LiveBoutPanel
              bout={live}
              wA={getWrestler(live.aId)}
              wB={getWrestler(live.bId)}
              onFinish={(winnerId, how) => finishBout(live.id, winnerId, how)}
            />
          ) : (
            <p className="rounded-2xl border border-primary/15 bg-card/60 p-4 text-sm text-muted-foreground">
              Aucun combat en cours.
            </p>
          )}

          <h3 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            À venir ({upcoming.length})
          </h3>
          <div className="space-y-3">
            {upcoming.length === 0 && (
              <p className="rounded-2xl border border-primary/15 bg-card/60 p-4 text-sm text-muted-foreground">
                Aucun affrontement programmé.
              </p>
            )}
            {upcoming.map((b) => (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/15 bg-card/60 p-4"
              >
                <div className="min-w-0">
                  <p className="font-display text-sm text-gold">
                    {b.time} · {b.round}
                  </p>
                  <p className="truncate font-semibold">
                    {getWrestler(b.aId)?.name ?? "—"} <span className="mx-1 text-accent">vs</span>{" "}
                    {getWrestler(b.bId)?.name ?? "—"}
                  </p>
                </div>
                <Button
                  variant="source"
                  size="source"
                  type="button"
                  disabled={!!live}
                  title={
                    live ? "Terminez le combat en cours avant d'en démarrer un autre" : undefined
                  }
                  onClick={() => startBout(b.id)}
                  className="shrink-0 rounded-full bg-live px-4 py-2 text-xs font-bold uppercase tracking-wider text-foreground transition disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Démarrer
                </Button>
              </div>
            ))}
          </div>

          <h3 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Terminés ({finished.length})
          </h3>
          <div className="space-y-3">
            {finished.length === 0 && (
              <p className="rounded-2xl border border-primary/15 bg-card/60 p-4 text-sm text-muted-foreground">
                Aucun affrontement terminé.
              </p>
            )}
            {finished.map((b) => {
              const wa = getWrestler(b.aId),
                wb = getWrestler(b.bId);
              const winnerName = getWrestler(b.winnerId ?? "")?.name.split(" ")[0];
              const cls = (id: string) =>
                b.winnerId === id
                  ? "font-semibold text-foreground"
                  : "text-muted-foreground line-through";
              return (
                <div key={b.id} className="rounded-2xl border border-primary/15 bg-card/60 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm text-gold">
                      {b.time} · {b.round}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">
                      {b.how}
                    </span>
                  </div>
                  <p className="mt-1.5 truncate">
                    <span className={cls(b.aId)}>{wa?.name ?? "—"}</span>
                    <span className="mx-2 text-accent">vs</span>
                    <span className={cls(b.bId)}>{wb?.name ?? "—"}</span>
                  </p>
                  {winnerName && (
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-success">
                      ✓ Victoire de {winnerName}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function AddWrestlerDialog({ onAdd }: { onAdd: (w: AdminWrestler) => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [nickname, setNickname] = useState("");
  const [wins, setWins] = useState("0");
  const [losses, setLosses] = useState("0");
  const [photo, setPhoto] = useState("");

  const reset = () => {
    setName("");
    setNickname("");
    setWins("0");
    setLosses("0");
    setPhoto("");
  };

  const handlePhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(String(reader.result ?? ""));
    reader.readAsDataURL(file);
  };

  const submit = () => {
    if (!name.trim()) return;
    onAdd({
      id: uid(),
      name: name.trim(),
      nickname: nickname.trim(),
      photo,
      wins: Number(wins) || 0,
      losses: Number(losses) || 0,
      eliminated: false,
    });
    reset();
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v) reset();
      }}
    >
      <DialogTrigger asChild>
        <Button
          variant="source"
          size="source"
          type="button"
          className="rounded-full bg-gold px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground"
        >
          + Ajouter un lutteur
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ajouter un lutteur</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-4">
          {photo ? (
            <img
              src={photo}
              alt=""
              className="h-16 w-16 shrink-0 rounded-full border-2 border-primary object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-primary/40 bg-secondary text-muted-foreground">
              <UserIcon className="h-7 w-7" />
            </div>
          )}
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="w-photo">Photo (carte lutteur)</Label>
            <Input id="w-photo" type="file" accept="image/*" onChange={handlePhoto} />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="w-name">Nom</Label>
          <Input
            id="w-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex. Boubacar Idé"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="w-nickname">Surnom</Label>
          <Input
            id="w-nickname"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="Ex. Le Marteau"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="w-wins">Victoires</Label>
            <Input
              id="w-wins"
              type="number"
              min="0"
              value={wins}
              onChange={(e) => setWins(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="w-losses">Défaites</Label>
            <Input
              id="w-losses"
              type="number"
              min="0"
              value={losses}
              onChange={(e) => setLosses(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="source"
            size="source"
            type="button"
            disabled={!name.trim()}
            onClick={submit}
          >
            Ajouter
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AddBoutDialog({
  wrestlers,
  onAdd,
}: {
  wrestlers: AdminWrestler[];
  onAdd: (b: AdminBout) => void;
}) {
  const [open, setOpen] = useState(false);
  const [aId, setAId] = useState("");
  const [bId, setBId] = useState("");
  const [round, setRound] = useState("");
  const [ring, setRing] = useState("Arène Langa Langa");
  const [time, setTime] = useState("");

  const reset = () => {
    setAId("");
    setBId("");
    setRound("");
    setRing("Arène Langa Langa");
    setTime("");
  };

  const valid = aId && bId && aId !== bId && round.trim() && time.trim();

  const submit = () => {
    if (!valid) return;
    onAdd({
      id: uid(),
      aId,
      bId,
      round: round.trim(),
      ring: ring.trim(),
      time: time.trim(),
      status: "upcoming",
    });
    reset();
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        if (!v) reset();
      }}
    >
      <DialogTrigger asChild>
        <Button
          variant="source"
          size="source"
          type="button"
          disabled={wrestlers.length < 2}
          title={wrestlers.length < 2 ? "Ajoutez au moins deux lutteurs d'abord" : undefined}
          className="rounded-full border border-primary/40 px-4 py-2 text-xs font-bold uppercase tracking-wider transition hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40"
        >
          + Créer un affrontement
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Créer un affrontement</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label>Lutteur A</Label>
            <Select value={aId} onValueChange={setAId}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir" />
              </SelectTrigger>
              <SelectContent>
                {wrestlers.map((w) => (
                  <SelectItem key={w.id} value={w.id} disabled={w.id === bId || w.eliminated}>
                    {w.name}
                    {w.eliminated ? " (Éliminé)" : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Lutteur B</Label>
            <Select value={bId} onValueChange={setBId}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir" />
              </SelectTrigger>
              <SelectContent>
                {wrestlers.map((w) => (
                  <SelectItem key={w.id} value={w.id} disabled={w.id === aId || w.eliminated}>
                    {w.name}
                    {w.eliminated ? " (Éliminé)" : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="b-round">Round</Label>
          <Input
            id="b-round"
            value={round}
            onChange={(e) => setRound(e.target.value)}
            placeholder="Ex. Quart de finale"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="b-time">Heure</Label>
            <Input
              id="b-time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              placeholder="Ex. 18:00"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="b-ring">Arène</Label>
            <Input id="b-ring" value={ring} onChange={(e) => setRing(e.target.value)} />
          </div>
        </div>
        <DialogFooter>
          <Button variant="source" size="source" type="button" disabled={!valid} onClick={submit}>
            Programmer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function LiveBoutPanel({
  bout,
  wA,
  wB,
  onFinish,
}: {
  bout: AdminBout;
  wA: AdminWrestler | undefined;
  wB: AdminWrestler | undefined;
  onFinish: (winnerId: string, how: string) => void;
}) {
  const [winner, setWinner] = useState("");
  const [how, setHow] = useState("");

  return (
    <div className="rounded-2xl border-2 border-primary bg-card p-5">
      <span className="inline-flex items-center gap-2 rounded-full bg-live px-3 py-1 text-xs font-bold uppercase tracking-widest text-foreground">
        <span className="h-2 w-2 animate-pulse rounded-full bg-foreground" /> {bout.round}
      </span>
      <p className="mt-3 font-display text-xl uppercase leading-tight">
        {wA?.name ?? "—"} <span className="text-accent">vs</span> {wB?.name ?? "—"}
      </p>
      <p className="text-sm text-muted-foreground">
        {bout.time} · {bout.ring}
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <Select value={winner} onValueChange={setWinner}>
          <SelectTrigger>
            <SelectValue placeholder="Vainqueur" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={bout.aId}>{wA?.name ?? "—"}</SelectItem>
            <SelectItem value={bout.bId}>{wB?.name ?? "—"}</SelectItem>
          </SelectContent>
        </Select>
        <Input
          placeholder="Méthode (ex. Chute au sol)"
          value={how}
          onChange={(e) => setHow(e.target.value)}
        />
        <Button
          variant="source"
          size="source"
          type="button"
          disabled={!winner}
          onClick={() => onFinish(winner, how.trim() || "Décision des arbitres")}
          className="rounded-full bg-gold px-5 py-2 text-xs font-bold uppercase tracking-wider text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40"
        >
          Terminer
        </Button>
      </div>
    </div>
  );
}
