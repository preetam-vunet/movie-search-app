import type { MovieSummary } from "../types";
import MovieCard from "./MovieCard";

type Props = {
  movies: MovieSummary[];
  favorites: Set<string>;
  onSelect: (imdbID: string) => void;
  onToggleFavorite: (id: string) => void;
};

export default function MovieGrid({ movies, favorites, onSelect, onToggleFavorite }: Props) {
  return (
    <section className="grid">
      {movies.map((m) => (
        <MovieCard
          key={m.imdbID}
          movie={m}
          isFavorite={favorites.has(m.imdbID)}
          onClick={() => onSelect(m.imdbID)}
          onToggleFavorite={() => onToggleFavorite(m.imdbID)}
        />
      ))}
    </section>
  );
}
