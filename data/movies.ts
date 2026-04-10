export type Movie = {
  id: number;
  title: string;
  year: number;
  genre: string;
  rating: string;
  description: string;
  poster: string;
};

export const movies: Movie[] = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    rating: "8.8",
    description: "A thief enters dreams to steal secrets and plant ideas.",
    poster: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX700_.jpg",
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    genre: "Adventure",
    rating: "8.7",
    description: "A team travels through space to save humanity.",
    poster: "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_FMjpg_UY3600_.jpg",
  },
  {
    id: 3,
    title: "The Matrix",
    year: 1999,
    genre: "Action",
    rating: "8.7",
    description: "A hacker discovers the truth about reality.",
    poster: "https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_FMjpg_UY3156_.jpg",
  },
  {
    id: 4,
    title: "Avatar",
    year: 2009,
    genre: "Fantasy",
    rating: "7.9",
    description: "A marine enters the world of Pandora.",
    poster: "https://m.media-amazon.com/images/M/MV5BMDEzMmQwZjctZWU2My00MWNlLWE0NjItMDJlYTRlNGJiZjcyXkEyXkFqcGc@._V1_FMjpg_UY2902_.jpg",
  },
];