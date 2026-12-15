const searchForm = document.querySelector("#search-movie");
const movieInput = document.querySelector("#movieInput");
const movieHub = document.querySelector("#movieHub");
const newMoviesTrack = document.querySelector("#newMoviesTrack");
const mobileMenuToggle = document.querySelector("#mobileMenuToggle");
const mobileMenu = document.querySelector("#mobileMenu");
const posterPlaceholder = "./poster-placeholder.svg";

function attachPosterFallback(image) {
  image.addEventListener("error", () => {
    if (image.dataset.fallbackApplied) return;
    image.dataset.fallbackApplied = "true";
    image.src = posterPlaceholder;
    image.alt = "Poster unavailable";
  });
}

if (mobileMenuToggle && mobileMenu) {
  mobileMenuToggle.addEventListener("click", () => {
    const isExpanded = mobileMenuToggle.getAttribute("aria-expanded") === "true";
    mobileMenuToggle.setAttribute("aria-expanded", String(!isExpanded));
    mobileMenuToggle.setAttribute(
      "aria-label",
      isExpanded ? "Open navigation menu" : "Close navigation menu",
    );
    mobileMenu.classList.toggle("hidden", isExpanded);
  });

  mobileMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      mobileMenu.classList.add("hidden");
      mobileMenuToggle.setAttribute("aria-expanded", "false");
      mobileMenuToggle.setAttribute("aria-label", "Open navigation menu");
    }
  });
}

// 1. Page load hote hi localStorage + New Movies Slider load karein
window.addEventListener("DOMContentLoaded", () => {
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

// 4. Search Cards ko 1 (Phone) | 3 (Tablet) | 5 (Laptop) grid mein render karein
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
      `movie-card group ${horizontal ? "w-40 shrink-0" : "min-w-0"} overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 p-2.5 cursor-pointer transition duration-200 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-400/10`;
    div.dataset.id = movie.imdbID;

    div.innerHTML = `
      <div class="overflow-hidden rounded-lg aspect-2/3 bg-zinc-800">
        <img src="${posterUrl}" alt="${movie.Title}" class="object-cover w-full h-full transition duration-300 group-hover:scale-105">
      </div>
      <div class="mt-3 flex items-start justify-between gap-2">
        <p class="min-w-0 flex-1 whitespace-normal wrap-break-word text-sm font-semibold leading-5 text-zinc-100" title="${movie.Title}">
          ${movie.Title}
        </p>
        <p class="shrink-0 rounded-lg bg-zinc-800 px-2 py-1 text-xs font-medium text-yellow-400">
          ${movie.Year}
        </p>
      </div>
    `;
    attachPosterFallback(div.querySelector("img"));
    container.append(div);
  });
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
  newMoviesTrack.innerHTML = "";

  // Seamless infinite loop ke liye array ko 2 baar duplicate karein
  const duplicatedMovies = [...movies, ...movies];

  duplicatedMovies.forEach((movie) => {
    const posterUrl =
      movie.Poster && movie.Poster !== "N/A"
        ? movie.Poster
        : posterPlaceholder;

    const card = document.createElement("div");
    card.className =
      "movie-card w-44 shrink-0 bg-zinc-900 p-2.5 rounded-2xl cursor-pointer border border-zinc-800 hover:border-red-500 transition duration-200";
    card.dataset.id = movie.imdbID;

    card.innerHTML = `
      <div class="relative overflow-hidden rounded-xl mb-2 aspect-2/3 bg-zinc-800">
        <span class="absolute top-2 left-2 z-10 bg-red-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded-md shadow">
          New
        </span>
        <img src="${posterUrl}" alt="${movie.Title}" class="object-cover w-full h-full hover:scale-105 transition duration-300">
      </div>
      <p class="whitespace-normal wrap-break-word text-white text-xs font-semibold" title="${movie.Title}">
        ${movie.Title}
      </p>
      <p class="text-gray-400 text-[11px] mt-0.5">${movie.Year}</p>
    `;

    attachPosterFallback(card.querySelector("img"));
    newMoviesTrack.append(card);
  });
}

// 6. Card click par detail page par bhejein (Grid aur Slider dono ke liye)
document.addEventListener("click", (e) => {
  const movieCard = e.target.closest(".movie-card");
  if (!movieCard) return;

  const imdbID = movieCard.dataset.id;
  location.href = `moveDetails.html?id=${imdbID}`;
});
