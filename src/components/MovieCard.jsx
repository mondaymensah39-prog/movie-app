
import { useState } from "react";

export default function MovieCard({ movie }) {
  const [imageFailed, setImageFailed] = useState(false);

  const hasPoster = movie.Poster && movie.Poster !== "N/A" && !imageFailed;

  return (
    <article className="movie-card">
      {hasPoster ? (
        <img
          src={movie.Poster}
          alt={`Poster of ${movie.Title}`}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="no-poster">No poster</div>
      )}

      <h3>{movie.Title}</h3>
      <p>{movie.Year} · {movie.Type}</p>
    </article>
  );
}