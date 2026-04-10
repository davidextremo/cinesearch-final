import { useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { movies } from "../data/movies";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([movies[0], movies[2]]);

  function removeFavorite(id: number) {
    setFavorites(favorites.filter((movie) => movie.id !== id));
  }

  return (
    <>
      <Navbar />

      <main className="container">
        <h1>Favorites</h1>
        <p>Your saved favorite movies.</p>

        {favorites.length === 0 ? (
          <p className="emptyMessage">No favorite movies yet.</p>
        ) : (
          <div className="simpleList">
            {favorites.map((movie) => (
              <div key={movie.id} className="simpleListItem">
                <span>{movie.title} ({movie.year})</span>
                <button onClick={() => removeFavorite(movie.id)}>Remove</button>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}