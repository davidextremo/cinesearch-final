import { useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { movies } from "../data/movies";

export default function WatchLaterPage() {
  const [watchLater, setWatchLater] = useState([movies[1], movies[3]]);

  function removeWatchLater(id: number) {
    setWatchLater(watchLater.filter((movie) => movie.id !== id));
  }

  return (
    <>
      <Navbar />

      <main className="container">
        <h1>Watch Later</h1>
        <p>Movies you want to watch in the future.</p>

        {watchLater.length === 0 ? (
          <p className="emptyMessage">No movies in watch later yet.</p>
        ) : (
          <div className="simpleList">
            {watchLater.map((movie) => (
              <div key={movie.id} className="simpleListItem">
                <span>{movie.title} ({movie.year})</span>
                <button onClick={() => removeWatchLater(movie.id)}>Remove</button>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}