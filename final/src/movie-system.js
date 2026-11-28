"use strict";

const movieCatalogue = JSON.parse(document.querySelector("#movie-catalogue").textContent).map(
  ([id, title, short, year, tmdb, poster, genres], rank) => ({ id, title, short, year, tmdb, poster, genres, rank: rank + 1 })
);
const moviesById = Object.fromEntries(movieCatalogue.map(movie => [movie.id, movie]));
moviesById.matrix = { id: "matrix", title: "The Matrix", short: "The Matrix", year: 1999, genres: ["action", "scifi", "thriller"] };
const defaultWatchHistory = ["begins", "dark", "inception"];
const movieRequest = "Tôi muốn xem phim Batman do Christopher Nolan đạo diễn.";
const movieGenreNames = {
  drama: "Chính kịch", crime: "Tội phạm", action: "Hành động", thriller: "Giật gân", fantasy: "Kỳ ảo",
  adventure: "Phiêu lưu", scifi: "Khoa học viễn tưởng", history: "Lịch sử", western: "Viễn Tây", comedy: "Hài", romance: "Lãng mạn",
};
const directSequels = { begins: "dark", dark: "rises", infinity: "endgame", godfather: "godfather2" };

const movieCredits = Object.fromEntries(movieCatalogue.map(movie => [movie.id, {
  url: movie.id === "odyssey" ? "https://www.universalpicturesathome.com/movies/the-odyssey-2026"
    : "https://www.themoviedb.org/movie/" + movie.tmdb + "/images/posters",
  credit: movie.id === "odyssey" ? "Poster · Universal Pictures" : "Poster · TMDB",
}]));

movieCredits.matrix = { url: "https://www.themoviedb.org/movie/603-the-matrix/images/posters", credit: "Poster · TMDB" };

function rankMovies(history, { limit = 5, genre = null } = {}) {
  const watched = new Set(history);
  const recency = history.slice().reverse();
  const score = candidate => recency.reduce((sum, id, distance) => {
    const context = moviesById[id];
    const common = candidate.genres.filter(tag => context.genres.includes(tag)).length;
    const norm = Math.sqrt(candidate.genres.length * context.genres.length);
    const next = directSequels[id] === candidate.id ? .42 : 0;
    return sum + .46 ** distance * (common / norm + next);
  }, 0);
  return movieCatalogue
    .filter(movie => !watched.has(movie.id) && (!genre || movie.genres.includes(genre)))
    .map(movie => ({ id: movie.id, rank: movie.rank, score: score(movie) }))
    .sort((a, b) => b.score - a.score || a.rank - b.rank)
    .slice(0, limit)
    .map(movie => movie.id);
}
