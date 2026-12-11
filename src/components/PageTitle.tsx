import type { ReactNode } from "react";

export function PageTitle({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-10 pt-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">{kicker}</p>
      <h1 className="mt-3 font-display text-5xl uppercase md:text-7xl">
        <span className="text-gold">{title}</span>
      </h1>
      {children && <p className="mt-4 text-lg text-muted-foreground">{children}</p>}
    </div>
  );
}
