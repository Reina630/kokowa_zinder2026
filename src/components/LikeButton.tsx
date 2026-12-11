import { useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { toggleLike, useLikes } from "@/lib/likes-store";
import { getWrestler } from "@/lib/kokowa-data";
import { cn } from "@/lib/utils";

export const fmt = (n: number) => n.toLocaleString("fr-FR");

const CONFETTI = ["🎉", "✨", "⭐"];

export function LikeButton({ id, className }: { id: string; className?: string }) {
  const { counts, mine } = useLikes();
  const liked = !!mine[id];
  const name = getWrestler(id)?.name ?? "";
  const [celebrate, setCelebrate] = useState(false);

  const handleClick = () => {
    const wasLiked = liked;
    toggleLike(id);
    if (!wasLiked) {
      setCelebrate(true);
      setTimeout(() => setCelebrate(false), 2200);
    }
  };

  return (
    <>
      <Button
        variant="source"
        size="source"
        onClick={handleClick}
        aria-pressed={liked}
        aria-label={liked ? "Retirer mon like" : "Liker ce lutteur"}
        className={cn(
          "group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition",
          liked
            ? "border-accent bg-accent text-accent-foreground shadow-glow"
            : "border-primary/40 bg-background/60 text-foreground hover:border-accent hover:text-accent",
          className,
        )}
      >
        <Heart
          key={String(liked)}
          className={cn("h-5 w-5 animate-like-pop", liked && "fill-current")}
        />
        <span className="tabular-nums">{fmt(counts[id] ?? 0)}</span>
      </Button>
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {celebrate && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-background/95 backdrop-blur-md"
              >
                {Array.from({ length: 15 }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: -100, x: Math.random() * window.innerWidth }}
                    animate={{ y: window.innerHeight + 100, rotate: 360 }}
                    transition={{ duration: 2.5, delay: Math.random() * 0.3, ease: "linear" }}
                    className="absolute text-3xl"
                  >
                    {CONFETTI[Math.floor(Math.random() * CONFETTI.length)]}
                  </motion.span>
                ))}

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", duration: 0.6 }}
                  className="relative text-center"
                >
                  {Array.from({ length: 8 }).map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{
                        scale: [0, 1, 0],
                        x: Math.cos((i * Math.PI * 2) / 8) * 180,
                        y: Math.sin((i * Math.PI * 2) / 8) * 180,
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute left-1/2 top-1/2 text-4xl"
                    >
                      ⭐
                    </motion.span>
                  ))}

                  <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="mb-6 text-9xl"
                    style={{ filter: "drop-shadow(0 0 20px rgba(251, 146, 60, 0.6))" }}
                  >
                    💪
                  </motion.div>

                  <motion.h2
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="font-display text-5xl uppercase text-gold md:text-6xl"
                  >
                    Allez {name} !!!
                  </motion.h2>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
