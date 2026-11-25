import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/SiteHeader";
import { storyTimeline } from "@/data/content";
import { games } from "@/data/games";

export const Route = createFileRoute("/a-serie")({
  head: () => ({
    meta: [
      { title: "A Série — God of War Brasil" },
      { name: "description", content: "O histórico de lançamentos e a linha do tempo da história de God of War." },
      { property: "og:title", content: "A Série — God of War Brasil" },
      { property: "og:description", content: "O histórico de lançamentos e a linha do tempo da história de God of War." },
    ],
  }),
  component: Serie,
});

function Serie() {
  const releases = [...games].sort((a, b) => a.year - b.year);
  return (
    <>
      <PageHeader kicker="Desde 2005" title="A Série" intro="Criada pela Santa Monica Studio, God of War acompanha Kratos da mitologia grega à nórdica — uma das franquias mais premiadas do PlayStation." />
      <div className="mx-auto grid max-w-6xl gap-16 px-4 py-16 lg:grid-cols-2">
        <section>
          <h2 className="text-2xl font-bold text-primary">Linha do tempo da história</h2>
          <p className="mt-2 text-muted-foreground">A ordem cronológica dos acontecimentos.</p>
          <ol className="mt-8 border-l border-border">
            {storyTimeline.map((t) => (
              <li key={t.order} className="relative mb-8 pl-8">
                <span className="absolute -left-4 flex h-8 w-8 items-center justify-center rounded-full border border-primary bg-background font-display text-sm text-primary">{t.order}</span>
                <h3 className="text-lg font-bold">{t.game}</h3>
                <p className="text-muted-foreground">{t.event}</p>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className="text-2xl font-bold text-primary">Histórico de lançamentos</h2>
          <p className="mt-2 text-muted-foreground">Na ordem em que chegaram aos jogadores.</p>
          <ul className="mt-8 divide-y divide-border rounded-sm border border-border bg-card">
            {releases.map((g) => (
              <li key={g.slug}>
                <Link to="/jogos/$slug" params={{ slug: g.slug }} className="flex items-center gap-4 px-5 py-4 transition hover:bg-secondary">
                  <span className="w-14 font-display text-xl text-primary">{g.year}</span>
                  <span className="flex-1">
                    <span className="block font-semibold">{g.title}</span>
                    <span className="text-sm text-muted-foreground">{g.platforms.join(" · ")}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
