import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo-gow-brasil.png.asset.json";
import { InstagramButton } from "./InstagramButton";

const nav = [
  { to: "/", label: "Início" },
  { to: "/a-serie", label: "A Série" },
  { to: "/jogos", label: "Jogos" },
  { to: "/personagens", label: "Personagens" },
  { to: "/participacoes", label: "Participações" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="shrink-0" onClick={() => setOpen(false)}>
          <img src={logo.url} alt="God of War Brasil" className="h-10 w-auto md:h-12" />
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="font-display text-sm uppercase tracking-wider text-foreground/80 transition hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <InstagramButton />
        </div>
        <button className="md:hidden" aria-label="Abrir menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 border-t border-border px-4 py-5 md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="font-display uppercase tracking-wider" activeOptions={{ exact: n.to === "/" }} activeProps={{ className: "text-primary" }}>
              {n.label}
            </Link>
          ))}
          <InstagramButton className="self-start" />
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center">
        <img src={logo.url} alt="God of War Brasil" className="h-10 w-auto opacity-90" />
        <InstagramButton />
        <p className="max-w-xl text-sm text-muted-foreground">
          Site de fã sem fins lucrativos. God of War é marca registrada da Sony Interactive Entertainment. Todo o conteúdo pertence aos respectivos donos.
        </p>
      </div>
    </footer>
  );
}

export function PageHeader({ kicker, title, intro }: { kicker: string; title: string; intro?: string }) {
  return (
    <section className="border-b border-border bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center">
        <p className="font-display text-xs uppercase tracking-[0.3em] text-accent">{kicker}</p>
        <h1 className="mt-3 text-4xl font-bold text-gold md:text-6xl">{title}</h1>
        {intro && <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{intro}</p>}
      </div>
    </section>
  );
}
