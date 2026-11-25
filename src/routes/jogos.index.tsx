import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/site/SiteHeader";
import { GameCard } from "@/components/site/GameCard";
import { games } from "@/data/games";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/jogos/")({
  head: () => ({
    meta: [
      { title: "Jogos — God of War Brasil" },
      { name: "description", content: "Galeria com todos os jogos e coleções de God of War, consoles e datas de lançamento." },
      { property: "og:title", content: "Jogos — God of War Brasil" },
      { property: "og:description", content: "Galeria com todos os jogos e coleções de God of War." },
    ],
  }),
  component: Jogos,
});

const filters = [
  { id: "todos", label: "Todos" },
  { id: "grega", label: "Saga Grega" },
  { id: "nordica", label: "Saga Nórdica" },
  { id: "colecao", label: "Coleções" },
] as const;

function Jogos() {
  const [f, setF] = useState<(typeof filters)[number]["id"]>("todos");
  const list = [...games]
    .sort((a, b) => a.year - b.year)
    .filter((g) => (f === "todos" ? true : f === "colecao" ? g.kind === "colecao" : g.era === f && g.kind !== "colecao"));
  return (
    <>
      <PageHeader kicker="Galeria" title="Jogos" intro="Todos os jogos originais, spin-offs, expansões e coleções da franquia." />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((x) => (
            <button key={x.id} onClick={() => setF(x.id)} className={cn("rounded-sm border px-4 py-2 font-display text-xs uppercase tracking-wider transition", f === x.id ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary")}>
              {x.label}
            </button>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((g) => <GameCard key={g.slug} game={g} />)}
        </div>
      </div>
    </>
  );
}
