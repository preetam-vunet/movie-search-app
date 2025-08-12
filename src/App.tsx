import React, { useState, useEffect, useCallback } from 'react';
import { ThemeProvider, createTheme, CssBaseline, Container, CircularProgress, Typography } from '@mui/material';
// import { Grid } from '@mui/material';
import { GridLegacy as Grid } from '@mui/material';

import debounce from 'lodash/debounce';

import Header from './components/Header';
import SearchInput from './components/SearchInput';
import MovieCard from './components/MovieCard';
import MovieDetailModal from './components/MovieDetailModal';
import Pagination from './components/Pagination';

import { searchMovies, getMovieDetails } from './api';
import { MovieSummary, MovieDetail, APIResponse } from './models';

const PAGE_SIZE = 10;

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<MovieSummary[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalResults, setTotalResults] = useState(0);
  const [page, setPage] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const [selectedMovie, setSelectedMovie] = useState<MovieDetail | null>(null);
  // const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [favorites, setFavorites] = useState<Set<string>>(() => {
  const savedFavorites = localStorage.getItem('favorites');
    return savedFavorites ? new Set(JSON.parse(savedFavorites)) : new Set();
  });


  useEffect(() => {
    const storedMode = localStorage.getItem('darkMode');
    if (storedMode) setDarkMode(storedMode === 'true');

    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) setFavorites(new Set(JSON.parse(savedFavorites)));
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(Array.from(favorites)));
  }, [favorites]);

  // const performSearch = useCallback(
  //   async (searchQuery: string, pageNumber: number) => {
  //     if (searchQuery.length < 2) {
  //       setMovies([]);
  //       setTotalResults(0);
  //       setError(null);
  //       setLoading(false);
  //       return;
  //     }

  //     setLoading(true);
  //     setError(null);

  //     try {
  //       const response: APIResponse = await searchMovies(searchQuery, pageNumber);

  //       if (response.Response === 'True') {
  //         setMovies(response.Search);
  //         setTotalResults(parseInt(response.totalResults, 10));
  //       } else {
  //         setMovies([]);
  //         setTotalResults(0);
  //         setError(response.Error || 'No results found');
  //       }
  //     } catch (err) {
  //       setError('Error fetching movies');
  //     }

  //     setLoading(false);
  //   },
  //   []
  // );

  const performSearch = useCallback(
    async (searchQuery: string, pageNumber: number) => {
      if (searchQuery.length < 2) {
        setMovies([]);
        setTotalResults(0);
        setError(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const page1 = await searchMovies(searchQuery, pageNumber);
        let results = page1.Search || [];

        if (results.length < 12) {
          const page2 = await searchMovies(searchQuery, pageNumber + 1);
          results = [...results, ...(page2.Search || [])].slice(0, 12);
        }

        if (results.length > 0) {
          setMovies(results);
          setTotalResults(parseInt(page1.totalResults, 10));
        } else {
          setMovies([]);
          setTotalResults(0);
          setError(page1.Error || 'No results found');
        }
      } catch {
        setError('Error fetching movies');
      }

      setLoading(false);
    },
    []
  );


  const debouncedSearch = useCallback(
    debounce((searchQuery: string, pageNumber: number) => {
      performSearch(searchQuery, pageNumber);
    }, 400),
    [performSearch]
  );

  useEffect(() => {
    debouncedSearch(query, page);
    return () => {
      debouncedSearch.cancel();
    };
  }, [query, page, debouncedSearch]);

  const toggleFavorite = (imdbID: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(imdbID)) newFavorites.delete(imdbID);
      else newFavorites.add(imdbID);
      return newFavorites;
    });
  };

  const openMovieDetail = async (imdbID: string) => {
    try {
      const details = await getMovieDetails(imdbID);
      if (details.Response === 'True') {
        setSelectedMovie(details);
      }
    } catch {
      // ignore errors here
    }
  };

  const closeMovieDetail = () => {
    setSelectedMovie(null);
  };

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const totalPages = Math.ceil(totalResults / PAGE_SIZE);

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
        },
      }),
    [darkMode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Container sx={{ py: 4 }}>
        <SearchInput value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} loading={loading} />

        {loading && (
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
            <CircularProgress />
          </div>
        )}

        {error && (
          <Typography color="error" align="center" sx={{ mt: 3 }}>
            {error}
          </Typography>
        )}

        {!loading && !error && movies.length === 0 && query.length >= 2 && (
          <Typography align="center" sx={{ mt: 3 }}>
            No movies found for &quot;{query}&quot;.
          </Typography>
        )}

        <Grid container spacing={3} sx={{ mt: 2 }}>
          {movies.map((movie) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={movie.imdbID}> 
              <MovieCard
                movie={movie}
                isFavorite={favorites.has(movie.imdbID)}
                toggleFavorite={toggleFavorite}
                onClick={openMovieDetail}
              />
            </Grid>
          ))}
        </Grid>

        {totalPages > 1 && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        )}

        {selectedMovie && (
          <MovieDetailModal
            movie={selectedMovie}
            darkMode={darkMode}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            onClose={closeMovieDetail}
          />
        )}
      </Container>
    </ThemeProvider>
  );
};

export default App;
