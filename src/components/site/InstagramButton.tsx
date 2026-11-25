import { Instagram } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function InstagramButton({ className }: { className?: string }) {
  const base =
    "inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-ember transition hover:brightness-110";
  if (!siteConfig.instagramUrl) {
    return (
      <span className={cn(base, "cursor-default opacity-80", className)} title="Nosso Instagram chega em breve">
        <Instagram className="h-4 w-4" /> Instagram em breve
      </span>
    );
  }
  return (
    <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className={cn(base, className)}>
      <Instagram className="h-4 w-4" /> Siga no Instagram
    </a>
  );
}
