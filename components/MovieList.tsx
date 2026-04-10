import { Movie } from "../data/movies";
import MovieCard from "./MovieCard";

type Props = {
  movies: Movie[];
  onAddFavorite: (movie: Movie) => void;
  onAddWatchLater: (movie: Movie) => void;
};

export default function MovieList({
  movies,
  onAddFavorite,
  onAddWatchLater,
}: Props) {
  if (movies.length === 0) {
    return <p className="emptyMessage">No movies found.</p>;
  }

  return (
    <div className="movieGrid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onAddFavorite={onAddFavorite}
          onAddWatchLater={onAddWatchLater}
        />
      ))}
    </div>
  );
}