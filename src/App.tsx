import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import MovieModal from "./components/MovieModal";
import type { MovieSummary, MovieDetail } from "./types";
import { searchMovies } from "./api/omdb";

function App() {
  const [movies, setMovies] = useState<MovieSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<MovieDetail | null>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  useEffect(() => {
    const favs = localStorage.getItem("favorites");
    if (favs) {
      setFavorites(new Set(JSON.parse(favs)));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify([...favorites]));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const newFavs = new Set(prev);
      if (newFavs.has(id)) newFavs.delete(id);
      else newFavs.add(id);
      return newFavs;
    });
  };

  const startSearch = (term: string) => {
    setQuery(term);
    if (term.length < 2) {
      setMovies([]);
      setHasMore(false);
      return;
    }
    setLoading(true);
    setError(null);
    setMovies([]);
    setPage(1);

    searchMovies(term, 1)
      .then(({ results }) => {
        setMovies(results);
        setHasMore(results.length >= 10);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setLoading(true);
    searchMovies(query, nextPage)
      .then(({ results }) => {
        setMovies((prev) => [...prev, ...results]);
        setPage(nextPage);
        setHasMore(results.length >= 10);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  return (
    <div className="bg-white">
      <header className="header">
        <h1>Movie Search</h1>
      </header>

      <main>
        <SearchBar onSearch={(term) => startSearch(term)} />

        {loading && <div className="info">Loading…</div>}
        {error && <div className="error">{error}</div>}
        {!loading && !error && movies.length === 0 && (
          <div className="info">Type at least 2 characters to search</div>
        )}

        <MovieGrid
          movies={movies}
          favorites={favorites}
          onSelect={(id) => setSelected({ imdbID: id } as MovieDetail)}
          onToggleFavorite={toggleFavorite}
        />

        {hasMore && !loading && (
          <div style={{ textAlign: "center", margin: "16px 0" }}>
            <button className="load-more" onClick={loadMore}>
              Load More
            </button>
          </div>
        )}

        {selected && (
          <MovieModal imdbID={selected.imdbID} onClose={() => setSelected(null)} />
        )}
      </main>
    </div>
  );
}

export default App;
