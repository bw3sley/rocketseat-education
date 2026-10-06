import { useEffect, useState } from "react";

import type { Movie } from "../types/movie";
import { REVEAL_DELAY_MS } from "../constants/ui";
import { MovieCard } from "./movie-card";

type MovieListProps = {
  movies: Movie[];
};

export function MovieList({ movies }: MovieListProps) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setRevealed(true), REVEAL_DELAY_MS);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="flex w-full flex-col gap-3.5 border-t border-ink/10 pt-8">
      {movies.map((movie, index) => (
        <MovieCard key={movie.id} movie={movie} index={index} revealed={revealed} isBest={index === 0} />
      ))}
    </div>
  );
}
