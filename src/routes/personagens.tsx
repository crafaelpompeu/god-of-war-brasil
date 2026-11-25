import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/SiteHeader";
import { characters } from "@/data/content";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/personagens")({
  head: () => ({
    meta: [
      { title: "Personagens — God of War Brasil" },
      { name: "description", content: "Os principais personagens de God of War, suas histórias e evolução ao longo da série." },
      { property: "og:title", content: "Personagens — God of War Brasil" },
      { property: "og:description", content: "Os principais personagens de God of War e sua evolução na série." },
    ],
  }),
  component: Personagens,
});

const eraName = { grega: "Grécia", nordica: "Nórdico", ambas: "Grécia e Nórdico" };

function Personagens() {
  return (
    <>
      <PageHeader kicker="Deuses, mortais e monstros" title="Personagens" intro="Conheça quem marcou a jornada de Kratos e como cada um mudou ao longo da série." />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-2">
        {characters.map((c) => (
          <article key={c.name} className="rounded-sm border border-border bg-card p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold">{c.name}</h2>
                <p className="text-primary">{c.title}</p>
              </div>
              <span className={cn("rounded-sm px-2 py-1 text-xs uppercase tracking-widest", c.era === "nordica" ? "bg-norse/20 text-norse" : c.era === "grega" ? "bg-greek/20 text-greek" : "bg-accent/25 text-foreground")}>{eraName[c.era]}</span>
            </div>
            <p className="mt-4 text-foreground/90">{c.bio}</p>
            <h3 className="mt-5 text-xs uppercase tracking-widest text-muted-foreground">Evolução na série</h3>
            <ul className="mt-2 space-y-2">
              {c.evolution.map((e) => (
                <li key={e} className="border-l-2 border-primary/60 pl-3 text-sm text-muted-foreground">{e}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
