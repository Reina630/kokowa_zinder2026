import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Facebook, Instagram, Mail, MapPin, Menu, Phone, Twitter, X } from "lucide-react";
import logo from "@/assets/kokowa-logo.webp";
import bande from "@/assets/bande-motif.webp";

export const nav = [
  { to: "/", label: "Accueil" },
  { to: "/lutteurs", label: "Nos lutteurs" },
  { to: "/score", label: "Score" },
  { to: "/historique", label: "Historique" },
  { to: "/faq", label: "FAQ" },
  { to: "/actualite", label: "Actualité" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-primary/30 shadow-card">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bande})` }}
        aria-hidden
      />
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
        <Link to="/" className="shrink-0" aria-label="Kokowa Zinder 2026 - accueil">
          <img
            src={logo}
            alt="Kokowa Sabre National Zinder 2026"
            className="h-14 w-auto"
            width={114}
            height={56}
          />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wider text-foreground/85 transition hover:bg-primary/15 hover:text-primary data-[status=active]:bg-gold data-[status=active]:text-primary-foreground"
            >
              {n.to === "/score" && (
                <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-live align-middle" />
              )}
              {n.label}
            </Link>
          ))}
        </nav>
        <Button
          variant="source"
          size="source"
          className="rounded-md p-2 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav className="relative flex flex-col gap-1 border-t border-primary/20 bg-background/95 p-4 lg:hidden">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: n.to === "/" }}
              className="rounded-md px-4 py-3 font-semibold uppercase tracking-wider data-[status=active]:bg-gold data-[status=active]:text-primary-foreground"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

const social = [
  { label: "Facebook", href: "#", Icon: Facebook },
  { label: "Twitter", href: "#", Icon: Twitter },
  { label: "Instagram", href: "#", Icon: Instagram },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative mt-24 border-t border-primary/20">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-80"
        style={{ backgroundImage: `url(${bande})` }}
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-4">
        <div>
          <img
            src={logo}
            alt="Kokowa Zinder 2026"
            className="mx-auto h-16 w-auto sm:mx-0"
            loading="lazy"
          />
          <h3 className="mt-4 font-display text-lg uppercase tracking-wide text-primary">
            Sabre National 2026
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">47ᵉ édition</p>
          <p className="text-sm text-muted-foreground">Zinder, Niger</p>
          <p className="text-sm text-muted-foreground">
            Propulsé par{" "}
            <Link
              to="/admin"
              className="underline-offset-2 transition hover:text-primary hover:underline"
            >
              e-iman
            </Link>
          </p>
        </div>
        <div>
          <h3 className="font-display text-lg uppercase tracking-wide text-primary">Navigation</h3>
          <nav className="mt-2 flex flex-col gap-2">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-sm font-semibold uppercase tracking-wider text-foreground/85 transition hover:text-primary"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h3 className="font-display text-lg uppercase tracking-wide text-primary">Contact</h3>
          <div className="mt-2 flex flex-col gap-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center justify-center gap-2 sm:justify-start">
              <MapPin className="h-4 w-4 shrink-0 text-accent" /> Zinder, Niger
            </span>
            <a
              href="mailto:iman@iman.ne"
              className="inline-flex items-center justify-center gap-2 transition hover:text-primary sm:justify-start"
            >
              <Mail className="h-4 w-4 shrink-0 text-accent" /> iman@iman.ne
            </a>
            <a
              href="tel:+22795006102"
              className="inline-flex items-center justify-center gap-2 transition hover:text-primary sm:justify-start"
            >
              <Phone className="h-4 w-4 shrink-0 text-accent" /> +227 95 00 61 02
            </a>
          </div>
        </div>
        <div>
          <h3 className="font-display text-lg uppercase tracking-wide text-primary">
            Réseaux sociaux
          </h3>
          <div className="mt-3 flex justify-center gap-3 sm:justify-start">
            {social.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 text-foreground/85 transition hover:border-primary hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
