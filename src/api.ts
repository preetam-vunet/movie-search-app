import { APIResponse, MovieDetail } from './models';

const API_KEY = 'bc86c92f'; 

export async function searchMovies(query: string, page = 1): Promise<APIResponse> {
  const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}&type=movie`);
  return res.json();
}

export async function getMovieDetails(imdbID: string): Promise<MovieDetail> {
  const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`);
  return res.json();
}
