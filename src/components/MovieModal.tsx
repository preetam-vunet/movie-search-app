import { useEffect, useState } from "react";
import { getMovieDetail } from "../api/omdb";
import type { MovieDetail } from "../types";

type Props = {
  imdbID: string;
  onClose: () => void;
};

export default function MovieModal({ imdbID, onClose }: Props) {
  const [detail, setDetail] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setErr(null);
    getMovieDetail(imdbID)
      .then((d) => mounted && setDetail(d))
      .catch((e) => mounted && setErr(e?.message || "Failed"))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, [imdbID]);

  // Close modal on ESC
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={onClose} aria-label="Close">
          ✕
        </button>
        {loading && <div className="info">Loading details…</div>}
        {err && <div className="error">{err}</div>}
        {detail && (
          <div className="detail">
            <div className="detail-left">
              {detail.Poster && detail.Poster !== "N/A" ? (
                <img src={detail.Poster} alt={detail.Title} />
              ) : (
                <div className="no-poster">No poster</div>
              )}
            </div>
            <div className="detail-right">
              <h2>
                {detail.Title}{" "}
                <span className="muted">({detail.Year})</span>
              </h2>
              <p className="meta">
                {[detail.Runtime, detail.Genre, detail.Released]
                  .filter(Boolean)
                  .join(" • ")}
              </p>
              <p className="plot">{detail.Plot}</p>
              <p><strong>Director:</strong> {detail.Director}</p>
              <p><strong>Actors:</strong> {detail.Actors}</p>
              <p><strong>IMDB:</strong> {detail.imdbRating} ({detail.imdbVotes} votes)</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
