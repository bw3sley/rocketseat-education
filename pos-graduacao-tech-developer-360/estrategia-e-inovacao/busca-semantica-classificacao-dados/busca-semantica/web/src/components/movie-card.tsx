import { useState } from "react";

import type { Movie } from "../types/movie";
import { REVEAL_STAGGER_MS } from "../constants/ui";

type MovieCardProps = {
  movie: Movie;
  index: number;
  revealed: boolean;
  isBest: boolean;
};

export function MovieCard({ movie, index, revealed, isBest }: MovieCardProps) {
  const [posterFailed, setPosterFailed] = useState(false);
  const score = movie.distance === null ? 0 : Math.min(100, Math.max(0, Math.round(movie.distance * 100)));
  const delay = `${index * REVEAL_STAGGER_MS}ms`;

  return (
    <article
      className={`relative grid grid-cols-[minmax(0,1fr)_auto] items-start gap-6 overflow-hidden rounded-2xl border bg-card py-6.5 pr-6 pl-7 text-left transition-[opacity,transform,border-color] duration-500 ease-out hover:border-ink/24 ${
        isBest ? "border-accent/35" : "border-ink/8"
      } ${revealed ? "translate-y-0 opacity-100" : "translate-y-3.5 opacity-0"}`}
      style={{ transitionDelay: delay }}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-ink/8">
        <div
          className={`h-full transition-[width] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${isBest ? "bg-accent" : "bg-ink/70"}`}
          style={{ width: `${score}%`, transitionDelay: delay }}
        />
      </div>

      <div className="flex min-w-0 flex-col gap-2">
        <div className="flex items-center gap-2.5 font-mono text-xs leading-none tracking-[0.06em] text-muted-dim">
          {String(index + 1).padStart(2, "0")}
          {isBest && (
            <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] leading-none font-medium tracking-[0.18em] text-canvas uppercase">
              mais próximo
            </span>
          )}
        </div>
        <h3 className="m-0 font-serif text-[32px] leading-[1.05] tracking-tight text-balance">{movie.title}</h3>
        {movie.tags.length > 0 && (
          <div className="font-mono text-xs leading-4 tracking-[0.06em] text-muted uppercase">
            {movie.tags.slice(0, 3).join("  ·  ")}
          </div>
        )}
        {movie.synopsis && <p className="mt-1 mb-0 line-clamp-3 text-[15px] leading-[23px] text-pretty text-ink/80">{movie.synopsis}</p>}
      </div>

      <div className="flex flex-col items-end gap-3">
        <div className="flex flex-col items-end gap-1">
          <span className={`font-serif text-[40px] leading-[0.9] italic tabular-nums ${isBest ? "text-accent" : "text-ink"}`}>
            {score}%
          </span>
          <span className="font-mono text-[10px] leading-none tracking-[0.12em] text-muted uppercase">proximidade</span>
        </div>

        {posterFailed ? (
          <div className="flex h-[120px] w-21 items-center justify-center rounded-md border border-ink/10 bg-[repeating-linear-gradient(135deg,#211e1a_0px,#211e1a_6px,#1a1815_6px,#1a1815_12px)] font-mono text-[9px] tracking-[0.08em] text-muted-dim">
            PÔSTER
          </div>
        ) : (
          <img
            src={movie.imageUrl}
            alt={`Pôster de ${movie.title}`}
            loading="lazy"
            onError={() => setPosterFailed(true)}
            className="h-[120px] w-21 rounded-md object-cover"
          />
        )}
      </div>
    </article>
  );
}
