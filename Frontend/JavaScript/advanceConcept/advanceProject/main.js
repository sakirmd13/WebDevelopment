const searchForm = document.querySelector("#search-movie");
const movieInput = document.querySelector("#movieInput");
const movieHub = document.querySelector("#movieHub");
const newMoviesTrack = document.querySelector("#newMoviesTrack");
const mobileMenuToggle = document.querySelector("#mobileMenuToggle");
const mobileMenu = document.querySelector("#mobileMenu");
const posterPlaceholder = "./poster-placeholder.svg";
const watchlistTrack = document.querySelector("#watchlistTrack");
const watchlistStatus = document.querySelector("#watchlistStatus");
const watchlistStorageKey = "movieWatchlist";
let watchlist = [];

function setWatchlistStatus(message, isError = false) {
  if (!watchlistStatus) return;
  watchlistStatus.textContent = message;
  watchlistStatus.classList.toggle("hidden", !message);
  watchlistStatus.classList.toggle("text-red-400", isError);
  watchlistStatus.classList.toggle("text-emerald-400", Boolean(message) && !isError);
}

function loadWatchlist() {
  try {
    const savedMovies = localStorage.getItem(watchlistStorageKey);
    if (!savedMovies) return [];

    const parsedMovies = JSON.parse(savedMovies);
    if (!Array.isArray(parsedMovies)) {
      throw new TypeError("Saved watchlist data must be an array.");
    }

    return parsedMovies.filter(
      (movie) => movie && typeof movie.imdbID === "string" && typeof movie.Title === "string",
    );
  } catch (error) {
    console.error("Could not load the saved watchlist:", error);
    setWatchlistStatus("The saved watchlist could not be loaded.", true);
    return [];
  }
}

function persistWatchlist(nextWatchlist) {
  try {
    localStorage.setItem(watchlistStorageKey, JSON.stringify(nextWatchlist));
  } catch (error) {
    console.error("Could not save the watchlist:", error);
    setWatchlistStatus("Could not save changes to your watchlist.", true);
    return false;
  }

  watchlist = nextWatchlist;
  renderWatchlist();
  refreshWatchlistButtons();
  return true;
}

function addToWatchlist(movie) {
  if (watchlist.some((savedMovie) => savedMovie.imdbID === movie.imdbID)) return;
  if (persistWatchlist([...watchlist, movie])) {
    setWatchlistStatus(`${movie.Title} added to your watchlist.`);
  }
}

function removeFromWatchlist(imdbID) {
  const movie = watchlist.find((savedMovie) => savedMovie.imdbID === imdbID);
  if (!movie) return;

  const nextWatchlist = watchlist.filter((savedMovie) => savedMovie.imdbID !== imdbID);
  if (persistWatchlist(nextWatchlist)) {
    setWatchlistStatus(`${movie.Title} removed from your watchlist.`);
  }
}

function refreshWatchlistButtons() {
  document.querySelectorAll(".watchlist-action").forEach((button) => {
    const isSaved = watchlist.some(
      (movie) => movie.imdbID === button.dataset.movieId,
    );
    button.textContent = isSaved ? "Remove" : "Add to Watchlist";
    button.setAttribute(
      "aria-label",
      `${isSaved ? "Remove" : "Add"} ${button.dataset.movieTitle} ${isSaved ? "from" : "to"} your watchlist`,
    );
    button.classList.toggle("text-red-400", isSaved);
    button.classList.toggle("text-yellow-400", !isSaved);
  });
}

function createWatchlistButton(movie) {
  const button = document.createElement("button");
  button.type = "button";
  button.className =
    "watchlist-action mt-auto w-full rounded-lg border border-zinc-700 px-2 py-2 text-xs font-semibold hover:border-yellow-400 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition";
  button.dataset.movieId = movie.imdbID;
  button.dataset.movieTitle = movie.Title;
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    if (watchlist.some((savedMovie) => savedMovie.imdbID === movie.imdbID)) {
      removeFromWatchlist(movie.imdbID);
    } else {
      addToWatchlist(movie);
    }
  });
  return button;
}

function renderWatchlist() {
  if (!watchlistTrack) return;
  if (!watchlist.length) {
    watchlistTrack.innerHTML =
      '<p class="shrink-0 text-sm text-gray-400">Your watchlist is empty. Add a movie to save it here.</p>';
    return;
  }
  renderMovieCards(watchlistTrack, watchlist, true);
}

function attachPosterFallback(image) {
  image.addEventListener("error", () => {
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = posterPlaceholder;
    image.alt = "Poster unavailable";
  });
}

if (mobileMenuToggle && mobileMenu) {
  const menuIcon = mobileMenuToggle.querySelector("path");
  const menuIconPath = "M4 6h16M4 12h16M4 18h16";
  const closeIconPath = "M6 6l12 12M18 6l-12 12";

  function setMobileMenuOpen(isOpen) {
    mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
    mobileMenu.classList.toggle("hidden", !isOpen);
    menuIcon.setAttribute("d", isOpen ? closeIconPath : menuIconPath);
  }

  mobileMenuToggle.addEventListener("click", () => {
    const isExpanded = mobileMenuToggle.getAttribute("aria-expanded") === "true";
    setMobileMenuOpen(!isExpanded);
  });

  mobileMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setMobileMenuOpen(false);
    }
  });

  document.addEventListener("click", (event) => {
    const isExpanded = mobileMenuToggle.getAttribute("aria-expanded") === "true";
    if (
      isExpanded &&
      !mobileMenu.contains(event.target) &&
      !mobileMenuToggle.contains(event.target)
    ) {
      setMobileMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      mobileMenuToggle.getAttribute("aria-expanded") === "true"
    ) {
      setMobileMenuOpen(false);
      mobileMenuToggle.focus();
    }
  });
}

// 1. Page load hote hi localStorage + New Movies Slider load karein
window.addEventListener("DOMContentLoaded", () => {
  watchlist = loadWatchlist();
  renderWatchlist();

  const savedMovies = localStorage.getItem("lastMovies");
  const savedQuery = localStorage.getItem("lastQuery");

  if (savedMovies) {
    displayMovies(JSON.parse(savedMovies));
  }
  if (savedQuery) {
    movieInput.value = savedQuery;
  }

  // Niche wale infinite slider ke liye latest 2026 movies fetch karein
  fetchNewMovies();
  fetchMovieSuggestions();
});

// 2. Form submit par search trigger karein
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let query = movieInput.value.trim();
  if (!query) {
    return;
  }
  fetchMovies(query);
});

// 3. API se movies fetch karein aur localStorage ko latest search se update karein
async function fetchMovies(movieName) {
  try {
    movieHub.innerHTML = `<p class="text-yellow-400 font-semibold col-span-full text-center py-10">Searching movies...</p>`;

    let response = await fetch(
      `https://www.omdbapi.com/?apikey=345668cd&s=${encodeURIComponent(movieName)}`,
    );
    let data = await response.json();

    if (data.Response === "False") {
      movieHub.innerHTML = `<p class="text-red-500 font-bold col-span-full text-center py-10">${data.Error}</p>`;
      return;
    }

    localStorage.removeItem("lastMovies");
    localStorage.removeItem("lastQuery");

    localStorage.setItem("lastMovies", JSON.stringify(data.Search));
    localStorage.setItem("lastQuery", movieName);

    displayMovies(data.Search);
  } catch (error) {
    console.error("Error:", error);
    movieHub.innerHTML = `<p class="text-red-500 font-bold col-span-full text-center py-10">Network error! Please try again.</p>`;
  }
}

// Search cards use the same responsive card layout as the recommendation rows.
function displayMovies(data) {
  movieHub.className =
    "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 p-4 bg-zinc-950 rounded-2xl border border-zinc-800";
  renderMovieCards(movieHub, data);
}

function renderMovieCards(container, movies, horizontal = false) {
  container.innerHTML = "";

  movies.forEach((movie) => {
    const posterUrl =
      movie.Poster && movie.Poster !== "N/A"
        ? movie.Poster
        : posterPlaceholder;

    const div = document.createElement("div");
    div.className =
      `movie-card group ${horizontal ? "w-44 shrink-0" : "min-w-0"} flex flex-col gap-y-3 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 p-2.5 cursor-pointer transition duration-200 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-400/10`;
    div.dataset.id = movie.imdbID;

    div.innerHTML = `
      <div class="overflow-hidden rounded-lg aspect-2/3 bg-zinc-800">
        <img src="${posterUrl}" alt="${movie.Title}" class="object-cover w-full h-full transition duration-300 group-hover:scale-105">
      </div>
      <div class="flex min-h-10 items-start justify-between gap-2">
        <p class="min-w-0 flex-1 whitespace-normal wrap-break-word text-sm font-semibold leading-5 text-zinc-100" title="${movie.Title}">
          ${movie.Title}
        </p>
        <p class="shrink-0 rounded-lg bg-zinc-800 px-2 py-1 text-xs font-medium text-yellow-400">
          ${movie.Year}
        </p>
      </div>
    `;
    attachPosterFallback(div.querySelector("img"));
    div.append(createWatchlistButton(movie));
    container.append(div);
  });
  refreshWatchlistButtons();
}

async function fetchMovieSuggestions() {
  const suggestions = [
    { containerId: "suggestedMoviesTrack", query: "movie", limit: 10 },
    { containerId: "cartoonMoviesTrack", query: "Toy Story", limit: 8 },
    { containerId: "funnyMoviesTrack", query: "Home Alone", limit: 4 },
  ];

  await Promise.all(
    suggestions.map(async ({ containerId, query, limit }) => {
      const container = document.getElementById(containerId);
      if (!container) return;

      try {
        const apiUrl = new URL("https://www.omdbapi.com/");
        apiUrl.search = new URLSearchParams({
          apikey: "345668cd",
          s: query,
          type: "movie",
        });
        const response = await fetch(apiUrl);
        const data = await response.json();

        if (data.Response === "True" && data.Search) {
          renderMovieCards(container, data.Search.slice(0, limit), true);
        } else {
          container.innerHTML = `<p class="text-gray-400 text-sm">${data.Error || "No suggestions found."}</p>`;
        }
      } catch (error) {
        console.error(`Could not load ${query} movie suggestions:`, error);
        container.innerHTML = `<p class="text-red-400 text-sm">Suggestions could not be loaded. Please try again later.</p>`;
      }
    }),
  );
}

// 5. Latest 2026 Movies fetch karke Infinite Slider mein lagayein
async function fetchNewMovies() {
  if (!newMoviesTrack) return;

  try {
    const apiKey = "345668cd";
    const apiUrl = new URL("https://www.omdbapi.com/");
    apiUrl.search = new URLSearchParams({
      apikey: apiKey,
      s: "movie",
      y: "2026",
      type: "movie",
    });

    let response = await fetch(apiUrl);
    let data = await response.json();

    if (data.Response === "True" && data.Search) {
      renderInfiniteSlider(data.Search);
    } else {
      // Agar 2026 mein 'movie' keyword se result na mile toh fallback search karein
      const fallbackUrl = new URL("https://www.omdbapi.com/");
      fallbackUrl.search = new URLSearchParams({
        apikey: apiKey,
        s: "the",
        y: "2026",
        type: "movie",
      });
      let fallbackRes = await fetch(fallbackUrl);
      let fallbackData = await fallbackRes.json();

      if (fallbackData.Response === "True" && fallbackData.Search) {
        renderInfiniteSlider(fallbackData.Search);
      } else {
        newMoviesTrack.innerHTML = `<p class="text-gray-400 text-sm px-4">${fallbackData.Error || data.Error || "No new releases found."}</p>`;
      }
    }
  } catch (error) {
    console.error("Slider Error:", error);
    newMoviesTrack.innerHTML = `<p class="text-red-500 text-sm px-4">Error: ${error.message}</p>`;
  }
}


function renderInfiniteSlider(movies) {
  // Seamless infinite loop ke liye array ko 2 baar duplicate karein
  const duplicatedMovies = [...movies, ...movies];
  renderMovieCards(newMoviesTrack, duplicatedMovies, true);
}

// 6. Card click par detail page par bhejein (Grid aur Slider dono ke liye)
document.addEventListener("click", (e) => {
  const movieCard = e.target.closest(".movie-card");
  if (!movieCard) return;

  const imdbID = movieCard.dataset.id;
  location.href = `moveDetails.html?id=${imdbID}`;
});
