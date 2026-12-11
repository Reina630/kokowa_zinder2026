import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw } from "lucide-react";
import {
  currentBout,
  eliminatedWrestlerIds,
  finishedBouts,
  getWrestler,
  upcomingBouts,
  type Wrestler,
} from "@/lib/kokowa-data";
import { LikeButton } from "./LikeButton";

function getBoutStatus(id: string) {
  if (currentBout.a === id || currentBout.b === id) {
    const opponentId = currentBout.a === id ? currentBout.b : currentBout.a;
    return {
      kind: "live" as const,
      opponent: getWrestler(opponentId)?.name,
      round: currentBout.round,
    };
  }
  const upcoming = upcomingBouts.find((b) => b.a === id || b.b === id);
  if (upcoming) {
    const opponentId = upcoming.a === id ? upcoming.b : upcoming.a;
    return {
      kind: "upcoming" as const,
      opponent: getWrestler(opponentId)?.name,
      time: upcoming.time,
    };
  }
  const finished = finishedBouts.find((b) => b.a === id || b.b === id);
  if (finished) {
    const opponentId = finished.a === id ? finished.b : finished.a;
    return {
      kind: "finished" as const,
      opponent: getWrestler(opponentId)?.name,
      won: finished.winner === id,
      how: finished.how,
    };
  }
  return { kind: "none" as const };
}

export function WrestlerCard({ w, rank }: { w: Wrestler; rank?: number }) {
  const eliminated = eliminatedWrestlerIds.has(w.id);
  const [flipped, setFlipped] = useState(false);
  const bout = getBoutStatus(w.id);
  const total = w.wins + w.losses;
  const winRate = total > 0 ? Math.round((w.wins / total) * 100) : 0;

  const toggle = () => setFlipped((f) => !f);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${flipped ? "Masquer" : "Voir"} les infos de ${w.name}`}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
      className="group relative cursor-pointer [perspective:1600px]"
    >
      <motion.div
        className="relative rounded-2xl shadow-card transition hover:-translate-y-1 hover:shadow-glow"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {/* Face avant */}
        <div className="backface-hidden overflow-hidden rounded-2xl border border-primary/20 bg-card">
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={w.photo}
              alt={w.name}
              loading="lazy"
              width={520}
              height={650}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-background via-background/20 to-transparent" />
            {rank !== undefined && (
              <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 font-display text-lg text-primary-foreground">
                #{rank}
              </span>
            )}
            <span
              className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur ${eliminated ? "bg-destructive/80 text-destructive-foreground" : "bg-success/80 text-success-foreground"}`}
            >
              {eliminated ? "Éliminé" : "En lice"}
            </span>
            <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-background/70 text-foreground/80 opacity-0 backdrop-blur transition group-hover:opacity-100">
              <RotateCw className="h-4 w-4" />
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {w.nickname}
              </p>
              <h3 className="font-display text-3xl uppercase leading-tight">{w.name}</h3>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 p-5 pt-3">
            <div>
              <p className="font-display text-4xl leading-none text-gold">{w.wins}</p>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                Victoires · {w.losses} défaites
              </p>
            </div>
            <div onClick={(e) => e.stopPropagation()}>
              <LikeButton id={w.id} />
            </div>
          </div>
        </div>

        {/* Face arrière */}
        <div className="backface-hidden absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-primary/20 bg-card p-6 [transform:rotateY(180deg)]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {w.nickname}
          </p>
          <h3 className="font-display text-2xl uppercase leading-tight">{w.name}</h3>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground">
              <span>Palmarès</span>
              <span>{winRate}% de victoires</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-secondary">
              <div className="h-full bg-gold" style={{ width: `${winRate}%` }} />
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              <span className="font-bold text-gold">{w.wins}</span> victoires ·{" "}
              <span className="font-bold text-destructive">{w.losses}</span> défaites · {total}{" "}
              combats
            </p>
          </div>

          <div className="mt-5 flex-1 rounded-xl border border-primary/15 bg-secondary/40 p-4 text-sm">
            {bout.kind === "live" && (
              <p>
                <span className="font-semibold text-live">● En direct</span> · {bout.round} contre{" "}
                <span className="font-semibold">{bout.opponent}</span>
              </p>
            )}
            {bout.kind === "upcoming" && (
              <p>
                <span className="font-semibold text-accent">Prochain combat</span> · {bout.time}{" "}
                contre <span className="font-semibold">{bout.opponent}</span>
              </p>
            )}
            {bout.kind === "finished" && (
              <p>
                <span
                  className={
                    bout.won ? "font-semibold text-success" : "font-semibold text-destructive"
                  }
                >
                  {bout.won ? "Victoire" : "Défaite"}
                </span>{" "}
                contre <span className="font-semibold">{bout.opponent}</span> · {bout.how}
              </p>
            )}
            {bout.kind === "none" && <p className="text-muted-foreground">Programme à venir.</p>}
          </div>

          <p className="mt-4 text-center text-xs uppercase tracking-wider text-muted-foreground">
            Touchez la carte pour revenir
          </p>
        </div>
      </motion.div>
    </div>
  );
}
