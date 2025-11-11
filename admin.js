import { movies, saveToLocalStorage } from "./main.js";

const title = document.getElementById("title");
const year = document.getElementById("year");
const genre = document.getElementById("genre");
const director = document.getElementById("director");
const rating = document.getElementById("rating");
const poster = document.getElementById("poster");
const addBtn = document.getElementById("addBtn");
const adminTable = document.querySelector("#adminTable tbody");

const renderTable = () => {
  adminTable.innerHTML = "";

  movies.forEach((movie) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${movie.poster}" width="60"/></td>
      <td>${movie.title}</td>
      <td>${movie.year}</td>
      <td>${movie.genre}</td>
      <td>${movie.rating}</td>
      <td><button class="delete-btn" data-id="${movie.id}">🗑️</button></td>
    `;
    adminTable.append(row);
  });
};

renderTable();

addBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const newMovie = {
    id: movies.length > 0 ? movies[movies.length - 1].id + 1 : 1,
    title: title.value,
    year: Number(year.value),
    genre: genre.value,
    director: director.value,
    rating: Number(rating.value),
    poster: poster.value,
    watched: false,
  };

  movies.push(newMovie);
  saveToLocalStorage();
  renderTable();
  document.getElementById("addMovieForm").reset();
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
