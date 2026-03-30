const API_KEY = "bda9cd7c3af9b3c21347f8a4f5f73e6f";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";

async function getMovieDetail(movieId) {
  try {
    const detailFilm = await axios.get(
      `https://api.themoviedb.org/3/movie/${movieId}?language=en-US`,
      { params: { api_key: API_KEY } },
    );
    const creditFilm = await axios.get(
      `https://api.themoviedb.org/3/movie/${movieId}/credits`,
      {
        params: { api_key: API_KEY },
      },
    );

    const detail = detailFilm.data;
    const credits = creditFilm.data;
    
    const directorObj = credits.crew.find((person) => person.job === "Director");
    const director = directorObj ? directorObj.name : "Unknown Director";

    const cast = credits.cast
    .slice(0, 3)
    .map((person) => person.name)
    .join(", ");

return { detail, director, cast };
  } catch (err) {
    console.log(err);
  }
}

function getMovieId() {
  return localStorage.getItem("selectedMovieId") || 777;
}

function renderGenre(genres) {
  return genres
    .map(
      (genre) => `
        <span class="border border-gray-600 text-gray-400 px-4 py-1 rounded-full text-xs">
            ${genre.name}
        </span>
    `,
    )
    .join("");
}

function renderDetail(detail, director, cast) {
  document.getElementById("poster").src = `${IMG_URL}${detail.poster_path}`;
  document.getElementById("genres").innerHTML = renderGenre(detail.genres);
  document.getElementById("title").textContent = detail.title;
  document.getElementById("rating").textContent = detail.vote_average.toFixed(1);
  document.getElementById("overview").textContent = detail.overview;
  document.getElementById("director").textContent = `Director: ${director}`;
  document.getElementById("cast").textContent = `Cast: ${cast}`;
}

async function init() {
  const movieId = getMovieId();
  const movieData = await getMovieDetail(movieId);

  if (movieData) {
    renderDetail(movieData.detail, movieData.director, movieData.cast);
  }
}
init();
