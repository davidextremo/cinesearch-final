import { Movie } from "../data/movies";

type Props = {
  movie: Movie;
  onAddFavorite: (movie: Movie) => void;
  onAddWatchLater: (movie: Movie) => void;
};

export default function MovieCard({
  movie,
  onAddFavorite,
  onAddWatchLater,
}: Props) {
  return (
    <div className="movieCard">
      <img src={movie.poster} alt={movie.title} className="moviePoster" />

      <h3>{movie.title}</h3>
      <p><strong>Year:</strong> {movie.year}</p>
      <p><strong>Genre:</strong> {movie.genre}</p>
      <p><strong>Rating:</strong> {movie.rating}</p>
      <p>{movie.description}</p>

      <div className="cardButtons">
        <button onClick={() => onAddFavorite(movie)}>Add to Favorites</button>
        <button onClick={() => onAddWatchLater(movie)}>Watch Later</button>
      </div>
    </div>
  );
}