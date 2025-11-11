let movies = JSON.parse(localStorage.getItem("movies")) || [];

const title = document.getElementById("title");
const year = document.getElementById("year");
const genre = document.getElementById("genre");
const director = document.getElementById("director");
const rating = document.getElementById("rating");
const poster = document.getElementById("poster");
const adminTable = document.querySelector("#adminTable tbody");
const addMovieForm = document.getElementById("addMovieForm");

function saveToLocalStorage() {
  localStorage.setItem("movies", JSON.stringify(movies));
}

function renderTable() {
  adminTable.innerHTML = "";
  movies.forEach((movie) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${movie.poster}" width="60"/></td>
      <td>${movie.title}</td>
      <td>${movie.year}</td>
      <td>${movie.genre}</td>
      <td>${movie.director}</td>
      <td>${movie.rating}</td>
      <td><button class="delete-btn" data-id="${movie.id}">🗑️</button></td>
    `;
    adminTable.append(row);
  });
}
renderTable();

addMovieForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const newMovie = {
    id: movies.length > 0 ? Math.max(...movies.map((m) => m.id)) + 1 : 1,
    title: title.value.trim(),
    year: Number(year.value),
    genre: genre.value.trim(),
    director: director.value.trim(),
    rating: Number(rating.value),
    poster: poster.value.trim(),
    watched: false,
  };

  movies.push(newMovie);
  saveToLocalStorage();
  renderTable();
  addMovieForm.reset();
});

adminTable.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const idToDelete = Number(e.target.dataset.id);
    const index = movies.findIndex((movie) => movie.id === idToDelete);
    if (index !== -1) {
      movies.splice(index, 1);
      saveToLocalStorage();
      renderTable();
    }
  }
});

window.addEventListener("storage", (e) => {
  if (e.key === "movies") {
    movies = JSON.parse(localStorage.getItem("movies")) || [];
    renderTable();
  }
});
