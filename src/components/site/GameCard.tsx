import { Link } from "@tanstack/react-router";
import { eraLabel, kindLabel, type Game } from "@/data/games";
import { cn } from "@/lib/utils";

export function GameCard({ game }: { game: Game }) {
  return (
    <Link
      to="/jogos/$slug"
      params={{ slug: game.slug }}
      className="group relative flex flex-col overflow-hidden rounded-sm border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-ember"
    >
      <span className={cn("absolute inset-x-0 top-0 h-1", game.era === "grega" ? "bg-greek" : "bg-norse")} />
      <div className="flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground">
        <span>{kindLabel[game.kind]}</span>
        <span className="font-display text-2xl text-primary/80">{game.year}</span>
      </div>
      <h3 className="mt-4 text-xl font-bold group-hover:text-primary">{game.title}</h3>
      <p className="mt-2 flex-1 text-muted-foreground">{game.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {game.platforms.map((p) => (
          <span key={p} className="rounded-sm bg-secondary px-2 py-1 text-xs">{p}</span>
        ))}
      </div>
      <p className={cn("mt-4 text-xs uppercase tracking-widest", game.era === "grega" ? "text-greek" : "text-norse")}>{eraLabel[game.era]}</p>
    </Link>
  );
}
