import React from "react";
import type { MovieSummary } from "../types";

type Props = {
  movie: MovieSummary;
  onClick: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export default function MovieCard({ movie, onClick, isFavorite, onToggleFavorite }: Props) {
  const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png";

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      onClick();
    }
  };

  return (
    <article
      className="card"
      onClick={onClick}
      onKeyDown={handleKeyPress}
      role="button"
      tabIndex={0}
    >
      <div className="poster-wrap">
        <img src={poster} alt={movie.Title} className="poster" />
        <button
          className={`fav-btn ${isFavorite ? "active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          ♥
        </button>
      </div>
      <div className="card-body">
        <h3 className="title">{movie.Title}</h3>
        <p className="year">{movie.Year}</p>
      </div>
    </article>
  );
}
