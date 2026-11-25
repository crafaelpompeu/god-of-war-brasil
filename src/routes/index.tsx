import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/kratos-atreus-hero.jpg.asset.json";
import { InstagramButton } from "@/components/site/InstagramButton";
import { GameCard } from "@/components/site/GameCard";
import { news } from "@/data/content";
import { games } from "@/data/games";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "God of War Brasil — Notícias e tudo sobre a franquia" },
      { name: "description", content: "Notícias, jogos, personagens e curiosidades de God of War em português." },
      { property: "og:title", content: "God of War Brasil" },
      { property: "og:description", content: "Notícias, jogos, personagens e curiosidades de God of War em português." },
    ],
  }),
  component: Index,
});

function Index() {
  const latest = games.filter((g) => g.kind !== "colecao").sort((a, b) => b.year - a.year).slice(0, 3);
  return (
    <>
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
        <img src={hero.url} alt="Kratos e Atreus" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto max-w-3xl px-4 text-center">
          <p className="font-display text-xs uppercase tracking-[0.35em] text-primary">Fã-site brasileiro</p>
          <h1 className="mt-4 text-5xl font-black leading-tight md:text-7xl">Explore o Mundo de God of War</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-foreground/85">
            Descubra tudo sobre a icônica série que fascina milhões de fãs ao redor do mundo.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <InstagramButton />
            <Link to="/jogos" className="rounded-sm border border-primary px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-wider text-primary transition hover:bg-primary/10">
              Ver os jogos
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Últimas Notícias</h2>
          <div className="rune-divider mx-auto mt-4 w-40" />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {news.map((n) => (
            <article key={n.title} className="rounded-sm border border-border bg-card p-6">
              <div className="flex items-center gap-3 text-xs uppercase tracking-widest">
                <span className="rounded-sm bg-accent px-2 py-1 text-accent-foreground">{n.tag}</span>
                <span className="text-muted-foreground">{n.date}</span>
              </div>
              <h3 className="mt-4 text-xl font-bold">{n.title}</h3>
              <p className="mt-2 text-muted-foreground">{n.excerpt}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="text-3xl font-bold md:text-4xl">Lançamentos recentes</h2>
          <Link to="/jogos" className="text-primary hover:underline">Todos os jogos →</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {latest.map((g) => <GameCard key={g.slug} game={g} />)}
        </div>
      </section>
    </>
  );
}
