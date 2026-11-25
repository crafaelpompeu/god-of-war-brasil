import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/SiteHeader";
import { cameos } from "@/data/content";

export const Route = createFileRoute("/participacoes")({
  head: () => ({
    meta: [
      { title: "Participações — God of War Brasil" },
      { name: "description", content: "As participações especiais de Kratos e referências a God of War em outros jogos." },
      { property: "og:title", content: "Participações — God of War Brasil" },
      { property: "og:description", content: "Kratos e God of War em outros jogos." },
    ],
  }),
  component: Participacoes,
});

function Participacoes() {
  const list = [...cameos].sort((a, b) => a.year - b.year);
  return (
    <>
      <PageHeader kicker="Cameos" title="Participações" intro="O Fantasma de Esparta também já apareceu em outros mundos. Veja onde Kratos e God of War deram as caras." />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c) => (
          <article key={c.game} className="rounded-sm border border-border bg-card p-6 transition hover:border-accent">
            <p className="font-display text-3xl text-accent">{c.year}</p>
            <h2 className="mt-2 text-xl font-bold">{c.game}</h2>
            <p className="text-sm text-primary">{c.platforms}</p>
            <p className="mt-3 text-muted-foreground">{c.description}</p>
          </article>
        ))}
      </div>
    </>
  );
}
