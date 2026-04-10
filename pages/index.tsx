import { useMemo, useState } from "react";
import Footer from "../components/Footer";
import MovieList from "../components/MovieList";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import { Movie, movies } from "../data/movies";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [watchLater, setWatchLater] = useState<Movie[]>([]);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  function handleAddFavorite(movie: Movie) {
    const exists = favorites.some((item) => item.id === movie.id);
    if (!exists) {
      setFavorites([...favorites, movie]);
    }
  }

  function handleAddWatchLater(movie: Movie) {
    const exists = watchLater.some((item) => item.id === movie.id);
    if (!exists) {
      setWatchLater([...watchLater, movie]);
    }
  }

  return (
    <>
      <Navbar />

      <main className="container">
        <section className="hero">
          <h1>Discover Movies with CineSearch</h1>
          <p>
            Search for movies, browse a card-based layout, and save your favorites
            or watch later choices.
          </p>
        </section>

        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

        <div className="summaryRow">
          <div className="summaryCard">
            <h3>Favorites</h3>
            <p>{favorites.length}</p>
          </div>
          <div className="summaryCard">
            <h3>Watch Later</h3>
            <p>{watchLater.length}</p>
          </div>
        </div>

        <MovieList
          movies={filteredMovies}
          onAddFavorite={handleAddFavorite}
          onAddWatchLater={handleAddWatchLater}
        />
      </main>

      <Footer />
    </>
  );
}