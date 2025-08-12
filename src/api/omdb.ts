import axios from "axios";
import type{ MovieSummary, MovieDetail } from "../types";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
if (!API_KEY) {
  console.warn("VITE_OMDB_API_KEY not set in .env");
}

const BASE = "https://www.omdbapi.com/";

export async function searchMovies(query: string, page = 1): Promise<{ results: MovieSummary[] }> {
  const res = await axios.get(BASE, {
    params: { apikey: API_KEY, s: query, page, type: "movie" },
  });
  const data = res.data;
  if (data.Response === "False") throw new Error(data.Error || "No results");
  const results: MovieSummary[] = data.Search.map((m: MovieSummary) => ({
    imdbID: m.imdbID,
    Title: m.Title,
    Year: m.Year,
    Poster: m.Poster,
    Type: m.Type,
  }));
  return { results };
}

export async function getMovieDetail(imdbID: string): Promise<MovieDetail> {
  const res = await axios.get(BASE, { params: { apikey: API_KEY, i: imdbID, plot: "full" } });
  const data = res.data;
  if (data.Response === "False") throw new Error(data.Error || "Not found");
  return data as MovieDetail;
}
