const form = document.getElementById("movie-form");
const titleInput = document.getElementById("movie-title");
const genreSelect = document.getElementById("movie-genre");
const message = document.getElementById("form-message");
const movieList = document.getElementById("movie-list");
const emptyMessage = document.getElementById("empty-message");

const watchlist = {
  movies: [{ title: "The Princess Bride", genre: "Adventure", watched: false }],
  toggleWatched(index) {
    this.movies[index].watched = !this.movies[index].watched;
  },
  removeMovie(index) {
    this.movies.splice(index, 1);
  }
};

function saveMovies() {
  localStorage.setItem("watchlist-movies", JSON.stringify(watchlist.movies));
}

function loadMovies() {
  const saved = localStorage.getItem("watchlist-movies");
  if (saved) {
    watchlist.movies = JSON.parse(saved);
  }
}

function renderMovies() {
  // Clear the list so movies don't get added twice
  movieList.innerHTML = "";

  // Show the empty message only when there are no movies
  emptyMessage.hidden = watchlist.movies.length > 0;

  watchlist.movies.forEach((movie, index) => {
    const li = document.createElement("li");

    const title = document.createElement("h3");
    title.textContent = movie.title;

    const details = document.createElement("p");
    details.textContent = `${movie.genre} · ${movie.watched ? "Watched" : "Not watched"}`;

    const statusButton = document.createElement("button");
    statusButton.type = "button";
    statusButton.textContent = movie.watched ? "Mark Unwatched" : "Mark Watched";

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove";

    statusButton.addEventListener("click", () => {
      watchlist.toggleWatched(index);
      saveMovies();
      renderMovies();
    });

    removeButton.addEventListener("click", () => {
      watchlist.removeMovie(index);
      saveMovies();
      renderMovies();
    });

    li.append(title, details, statusButton, removeButton);
    movieList.append(li);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const genre = genreSelect.value;

  if (title === "") {
    message.textContent = "Please enter a movie title.";
    return;
  }

  if (genre === "") {
    message.textContent = "Please choose a genre.";
    return;
  }

  watchlist.movies.push({ title: title, genre: genre, watched: false });

  message.textContent = "";
  form.reset();
  titleInput.focus();

  saveMovies();
  renderMovies();
});

loadMovies();
renderMovies();