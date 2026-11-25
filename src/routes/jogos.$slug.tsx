import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { eraLabel, getGame, kindLabel } from "@/data/games";

export const Route = createFileRoute("/jogos/$slug")({
  loader: ({ params }) => {
    const game = getGame(params.slug);
    if (!game) throw notFound();
    return { game };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? `${loaderData.game.title} (${loaderData.game.year}) — God of War Brasil` : "Jogo não encontrado — God of War Brasil";
    const d = loaderData?.game.summary ?? "Jogo não encontrado.";
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "article" }] };
  },
  notFoundComponent: () => (
    <div className="py-32 text-center">
      <h1 className="text-3xl font-bold">Jogo não encontrado</h1>
      <Link to="/jogos" className="mt-4 inline-block text-primary">Voltar aos jogos</Link>
    </div>
  ),
  component: GamePage,
});

function GamePage() {
  const { game } = Route.useLoaderData();
  const info = [
    ["Lançamento", game.releaseDate],
    ["Plataformas", game.platforms.join(", ")],
    ["Desenvolvedora", game.developer],
    ...(game.director ? [["Direção", game.director]] : []),
    ["Tipo", kindLabel[game.kind]],
    ["Saga", eraLabel[game.era]],
  ];
  return (
    <article className="mx-auto max-w-5xl px-4 py-14">
      <Link to="/jogos" className="text-sm text-primary hover:underline">← Todos os jogos</Link>
      <p className="mt-6 font-display text-xs uppercase tracking-[0.3em] text-accent">{game.year}</p>
      <h1 className="mt-2 text-4xl font-black text-gold md:text-6xl">{game.title}</h1>
      <p className="mt-4 max-w-2xl text-xl text-muted-foreground">{game.summary}</p>
      <div className="mt-12 grid gap-10 md:grid-cols-[1fr_300px]">
        <div>
          <h2 className="text-2xl font-bold text-primary">A história</h2>
          <div className="mt-4 space-y-4 leading-relaxed">
            {game.story.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <h2 className="mt-10 text-2xl font-bold text-primary">Curiosidades</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
            {game.facts.map((f) => <li key={f}>{f}</li>)}
          </ul>
        </div>
        <aside className="h-fit rounded-sm border border-border bg-card p-6">
          <h2 className="text-lg font-bold">Ficha técnica</h2>
          <dl className="mt-4 space-y-3">
            {info.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs uppercase tracking-widest text-muted-foreground">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </article>
  );
}
