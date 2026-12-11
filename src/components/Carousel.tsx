import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

type Slide = { src: string; caption: string };

export function PhotoCarousel({ slides, className = "" }: { slides: Slide[]; className?: string }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [playing, slides.length]);
  const go = (d: number) => setI((x) => (x + d + slides.length) % slides.length);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-primary/25 shadow-card ${className}`}
    >
      {slides.map((s, idx) => (
        <div
          key={s.src}
          className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? "opacity-100" : "opacity-0"}`}
          aria-hidden={idx !== i}
        >
          <img
            src={s.src}
            alt={s.caption}
            loading={idx === 0 ? "eager" : "lazy"}
            className={`h-full w-full object-cover ${idx === i ? "animate-ken-burns" : ""}`}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-transparent" />
      <p className="absolute bottom-5 left-6 right-40 font-display text-2xl uppercase tracking-wide md:text-3xl">
        {slides[i]?.caption}
      </p>
      <div className="absolute bottom-5 right-5 flex items-center gap-2">
        <Button
          variant="source"
          size="source"
          onClick={() => go(-1)}
          aria-label="Image précédente"
          className="rounded-full bg-background/70 p-2 backdrop-blur hover:bg-primary hover:text-primary-foreground"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <Button
          variant="source"
          size="source"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Mettre en pause" : "Lancer le défilement"}
          className="rounded-full bg-background/70 p-2 backdrop-blur hover:bg-primary hover:text-primary-foreground"
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </Button>
        <Button
          variant="source"
          size="source"
          onClick={() => go(1)}
          aria-label="Image suivante"
          className="rounded-full bg-background/70 p-2 backdrop-blur hover:bg-primary hover:text-primary-foreground"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
      <div className="absolute left-6 top-5 flex gap-1.5">
        {slides.map((s, idx) => (
          <Button
            variant="source"
            size="source"
            key={s.src}
            onClick={() => setI(idx)}
            aria-label={`Image ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-primary" : "w-3 bg-foreground/40"}`}
          />
        ))}
      </div>
    </div>
  );
}
