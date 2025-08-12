export interface MovieSummary {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

export interface MovieDetail extends MovieSummary {
  Genre: string;
  Director: string;
  Plot: string;
  Runtime?: string;
  Actors?: string;
  imdbRating?: string;
  Response: string;
  Error?: string;
}

export interface APIResponse {
  Search: MovieSummary[];
  totalResults: string;
  Response: string;
  Error?: string;
}
