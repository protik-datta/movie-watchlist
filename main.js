export let movies = JSON.parse(localStorage.getItem("movies")) || [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    director: "Christopher Nolan",
    rating: 8.8,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 2,
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    director: "Christopher Nolan",
    rating: 9.0,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    director: "Christopher Nolan",
    rating: 8.6,
    poster:
      "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 4,
    title: "The Shawshank Redemption",
    year: 1994,
    genre: "Drama",
    director: "Frank Darabont",
    rating: 9.3,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 5,
    title: "The Godfather",
    year: 1972,
    genre: "Crime",
    director: "Francis Ford Coppola",
    rating: 9.2,
    poster:
      "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 6,
    title: "The Godfather: Part II",
    year: 1974,
    genre: "Crime",
    director: "Francis Ford Coppola",
    rating: 9.0,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMWMwMGQzZTItY2JlNC00OWZiLWIyMDctNDk2ZDQ2YjRjMWQ0XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 7,
    title: "Pulp Fiction",
    year: 1994,
    genre: "Crime",
    director: "Quentin Tarantino",
    rating: 8.9,
    poster:
      "https://www.crew-united.com/Media/Images/457/457734/457734.entity.jpg",
    watched: false,
  },
  {
    id: 8,
    title: "The Lord of the Rings: The Fellowship of the Ring",
    year: 2001,
    genre: "Fantasy",
    director: "Peter Jackson",
    rating: 8.8,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMTM5MzcwOTg4MF5BMl5BanBnXkFtZTgwOTQwMzQxMDE@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 9,
    title: "The Lord of the Rings: The Two Towers",
    year: 2002,
    genre: "Fantasy",
    director: "Peter Jackson",
    rating: 8.7,
    poster:
      "https://m.media-amazon.com/images/M/MV5BZGMxZTdjZmYtMmE2Ni00ZTdkLWI5NTgtNjlmMjBiNzU2MmI5XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 10,
    title: "The Lord of the Rings: The Return of the King",
    year: 2003,
    genre: "Fantasy",
    director: "Peter Jackson",
    rating: 8.9,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNzA5ZDNlZWMtM2NhNS00NDJjLTk4NDItYTRmY2EwMWZlMTY3XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 11,
    title: "Fight Club",
    year: 1999,
    genre: "Drama",
    director: "David Fincher",
    rating: 8.8,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNDIzNDU0YzEtYzE5Ni00ZjlkLTk5ZjgtNjM3NWE4YzA3Nzk3XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 12,
    title: "Forrest Gump",
    year: 1994,
    genre: "Drama",
    director: "Robert Zemeckis",
    rating: 8.8,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 13,
    title: "The Matrix",
    year: 1999,
    genre: "Sci-Fi",
    director: "Lana Wachowski",
    rating: 8.7,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 14,
    title: "Gladiator",
    year: 2000,
    genre: "Action",
    director: "Ridley Scott",
    rating: 8.5,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMDliMmNhNDEtODUyOS00MjNlLTgxODEtN2U3NzIxMGVkZTA1L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 15,
    title: "The Prestige",
    year: 2006,
    genre: "Drama",
    director: "Christopher Nolan",
    rating: 8.5,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMjA4NDI0MTIxNF5BMl5BanBnXkFtZTYwNTM0MzY2._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 16,
    title: "The Lion King",
    year: 1994,
    genre: "Animation",
    director: "Roger Allers",
    rating: 8.5,
    poster:
      "https://m.media-amazon.com/images/M/MV5BYTYxNGMyZTYtMjE3MS00MzNjLWFjNmYtMDk3N2FmM2JiM2M1XkEyXkFqcGdeQXVyNjY5NDU4NzI@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 17,
    title: "Avengers: Endgame",
    year: 2019,
    genre: "Action",
    director: "Anthony Russo",
    rating: 8.4,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 18,
    title: "Avengers: Infinity War",
    year: 2018,
    genre: "Action",
    director: "Anthony Russo",
    rating: 8.4,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 19,
    title: "The Mandalorian",
    year: 2019,
    genre: "Sci-Fi",
    director: "Jon Favreau",
    rating: 8.8,
    poster:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoy2e8DCTcrDmPaa-lkrfJB5Ky8mbwJwbnDg&s",
    watched: false,
  },
  {
    id: 20,
    title: "Stranger Things",
    year: 2016,
    genre: "Sci-Fi",
    director: "The Duffer Brothers",
    rating: 8.7,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMDZkYmVhNjMtNWU4MC00MDQxLWE3MjYtZGMzZWI1ZjhlOWJmXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 21,
    title: "Breaking Bad",
    year: 2008,
    genre: "Crime",
    director: "Vince Gilligan",
    rating: 9.5,
    poster:
      "https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDQ1LWFjMjMtNjA5ZDdiYjdiODU5XkEyXkFqcGdeQXVyMTMzNDExODE5._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 22,
    title: "Better Call Saul",
    year: 2015,
    genre: "Crime",
    director: "Vince Gilligan",
    rating: 8.7,
    poster:
      "https://m.media-amazon.com/images/M/MV5BZDA4YmE0OTYtMmRmNS00Mzk2LTlhM2MtNjk4NzBjZGE1MmIyXkEyXkFqcGdeQXVyMTMzNDExODE5._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 23,
    title: "Game of Thrones",
    year: 2011,
    genre: "Fantasy",
    director: "David Benioff",
    rating: 9.3,
    poster:
      "https://m.media-amazon.com/images/M/MV5BYTRiNDQwYzAtMzVlZS00NTI5LWJjYjUtMzkwNTUzMWMxZTllXkEyXkFqcGdeQXVyNDIzMzcwNjc@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 24,
    title: "The Witcher",
    year: 2019,
    genre: "Fantasy",
    director: "Lauren Schmidt",
    rating: 8.2,
    poster:
      "https://i.pinimg.com/474x/f1/0c/d4/f10cd43fcfffe6b7fa0d0b4a63ae5b04.jpg",
    watched: false,
  },
  {
    id: 25,
    title: "The Office (US)",
    year: 2005,
    genre: "Comedy",
    director: "Greg Daniels",
    rating: 8.9,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMDNkOTE4NDQtMTNmYi00MWE0LWE4ZTktYTc0NzhhNWIzNzJiXkEyXkFqcGdeQXVyMzQ2MDI5NjU@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 26,
    title: "Friends",
    year: 1994,
    genre: "Comedy",
    director: "David Crane",
    rating: 8.9,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNDVkYjU0MzctMWRmZi00NTkxLTgwZWEtOWVhYjZlYjllYmU4XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 27,
    title: "The Boys",
    year: 2019,
    genre: "Action",
    director: "Eric Kripke",
    rating: 8.7,
    poster:
      "https://m.media-amazon.com/images/M/MV5BOTEyNDJhMDAtY2U5ZS00OTMzLTkwODktMjU3MjFkZWVlMGYyXkEyXkFqcGdeQXVyMjkwOTAyMDU@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 28,
    title: "Sherlock",
    year: 2010,
    genre: "Crime",
    director: "Mark Gatiss",
    rating: 9.1,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMWY3NTljMjEtYzRiMi00NWM2LTkzNjItZTVmZjE0MTdjMjJhL2ltYWdlL2ltYWdlXkEyXkFqcGdeQXVyNTQ4NTc5OTU@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 29,
    title: "Black Mirror",
    year: 2011,
    genre: "Sci-Fi",
    director: "Charlie Brooker",
    rating: 8.8,
    poster:
      "https://m.media-amazon.com/images/M/MV5BYTM3YWVhMDMtNjczMy00NGEyLWJhZDctYjNhMTRkNDE0ZTI1XkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 30,
    title: "The Crown",
    year: 2016,
    genre: "Drama",
    director: "Peter Morgan",
    rating: 8.7,
    poster:
      "https://image.tmdb.org/t/p/original/nrjxuvdDUOTP0GXsBsVYEH0FcnD.jpg",
    watched: false,
  },
  {
    id: 31,
    title: "Mindhunter",
    year: 2017,
    genre: "Crime",
    director: "David Fincher",
    rating: 8.6,
    poster:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5QgoMXbLR2AAmd8Vrg0zX4Wh01DPjfjyFzg&s",
    watched: false,
  },
  {
    id: 32,
    title: "Chernobyl",
    year: 2019,
    genre: "Drama",
    director: "Johan Renck",
    rating: 9.4,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNzU0OTI4YTQtNGQ1ZS00ZjA4LTg3MTMtZjkyZWNjN2RiZDJmXkEyXkFqcGc@._V1_.jpg",
    watched: false,
  },
  {
    id: 33,
    title: "The Queen's Gambit",
    year: 2020,
    genre: "Drama",
    director: "Scott Frank",
    rating: 8.6,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMmRlNjQxNWQtMjk1OS00N2QxLTk0YWQtMzRhYjY5YTFhNjMxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 34,
    title: "Avatar",
    year: 2009,
    genre: "Sci-Fi",
    director: "James Cameron",
    rating: 7.8,
    poster:
      "https://m.media-amazon.com/images/M/MV5BZDA0OGQxNTItMDZkMC00N2UyLTg3MzMtYTJmNjg3Nzk5MzRiXkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 35,
    title: "Titanic",
    year: 1997,
    genre: "Drama",
    director: "James Cameron",
    rating: 7.8,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMDdmZGU3NDQtY2E5My00ZTliLWIzOTUtMTY4ZGI1YjdiNjk3XkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 36,
    title: "Joker",
    year: 2019,
    genre: "Drama",
    director: "Todd Phillips",
    rating: 8.5,
    poster:
      "https://m.media-amazon.com/images/M/MV5BNGVjNWI4ZGUtNzE0MS00YTJmLWE0ZDctN2ZiYTk2YmI3NTYyXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 37,
    title: "Parasite",
    year: 2019,
    genre: "Thriller",
    director: "Bong Joon-ho",
    rating: 8.6,
    poster:
      "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 38,
    title: "The Haunting of Hill House",
    year: 2018,
    genre: "Horror",
    director: "Mike Flanagan",
    rating: 8.6,
    poster:
      "https://m.media-amazon.com/images/M/MV5BMTU4NzA4MDEwNF5BMl5BanBnXkFtZTgwMTQxODYzNjM@._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
  {
    id: 39,
    title: "Money Heist",
    year: 2017,
    genre: "Crime",
    director: "Álex Pina",
    rating: 8.3,
    poster:
      "https://image.tmdb.org/t/p/original/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
    watched: false,
  },
  {
    id: 40,
    title: "Squid Game",
    year: 2021,
    genre: "Thriller",
    director: "Hwang Dong-hyuk",
    rating: 8.0,
    poster:
      "https://m.media-amazon.com/images/M/MV5BYWE3MDVkN2EtNjQ5MS00ZDQ4LTliNzYtMjc2YWMzMDEwMTA3XkEyXkFqcGdeQXVyMTEzMTI1Mjk3._V1_FMjpg_UX1000_.jpg",
    watched: false,
  },
];

const searchInput = document.getElementById("searchInput");
const genreFilter = document.getElementById("genreFilter");
const filterBtn = document.getElementById("filterBtn");
const movieList = document.getElementById("movieList");

export function updateMoviesFromStorage() {
  movies = JSON.parse(localStorage.getItem("movies")) || [];
}

export const displayMovies = (movieArray) => {
  const movieList = document.getElementById("movieList");
  movieList.innerHTML = "";

  movieArray.forEach((movie) => {
    const card = document.createElement("div");
    card.classList.add("movie-card");

    const poster = document.createElement("img");
    poster.classList.add("movie-poster");
    poster.src = movie.poster;
    poster.alt = `${movie.title} Poster`;

    const info = document.createElement("div");
    info.classList.add("movie-info");

    const title = document.createElement("h3");
    title.classList.add("movie-title");
    title.textContent = movie.title;

    const yearGenre = document.createElement("p");
    yearGenre.classList.add("movie-year-genre");
    yearGenre.textContent = `${movie.year} • ${movie.genre}`;

    const watchBtn = document.createElement("button");
    watchBtn.classList.add("watch-btn");
    watchBtn.textContent = movie.watched ? "Watched" : "Unwatched";

    watchBtn.addEventListener("click", () => {
      movie.watched = !movie.watched;
      localStorage.setItem("movies", JSON.stringify(movies));
      displayMovies(movies);
    });

    info.appendChild(title);
    info.appendChild(yearGenre);
    info.appendChild(watchBtn);

    card.appendChild(poster);
    card.appendChild(info);

    movieList.appendChild(card);
  });
};

displayMovies(movies);

searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.toLowerCase();
  const filtered = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchText)
  );
  displayMovies(filtered);
});

genreFilter.addEventListener("change", () => {
  const selectedGenre = genreFilter.value;

  if (selectedGenre === "all") {
    displayMovies(movies);
  } else {
    const selected = movies.filter((movie) => movie.genre === selectedGenre);
    displayMovies(selected);
  }
});

let showUnwatched = false;

filterBtn.addEventListener("click", () => {
  showUnwatched = !showUnwatched;

  filterBtn.textContent = showUnwatched ? "Show All" : "Show Unwatched";

  if (showUnwatched) {
    const unwatchedMovie = movies.filter((movie) => !movie.watched);
    displayMovies(unwatchedMovie);
  } else {
    displayMovies(movies);
  }
});

document.getElementById("adminIcon").addEventListener("click", () => {
  window.location.href = "admin.html";
});

window.addEventListener("DOMContentLoaded",()=>{
  updateMoviesFromStorage();
  displayMovies(movies);
})

window.addEventListener("storage", (e) => {
  if (e.key === "movies") {
    updateMoviesFromStorage();
    displayMovies(movies);
  }
});