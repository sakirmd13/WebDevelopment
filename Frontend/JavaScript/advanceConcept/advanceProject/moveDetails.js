
      
   const params = new URLSearchParams(location.search);
const imdbID = params.get("id");
const detailsContainer = document.querySelector("#movieDetails");
const posterPlaceholder = "./poster-placeholder.svg";

async function fetchMovie() {
  if (!imdbID) {
    detailsContainer.innerHTML = `<p class="text-red-500">No Movie ID found in URL!</p>`;
    return;
  }

  detailsContainer.innerHTML = `<p class="text-gray-400">Loading movie details...</p>`;

  try {
    let response = await fetch(
      `https://www.omdbapi.com/?apikey=345668cd&i=${encodeURIComponent(imdbID)}`
    );
    let data = await response.json();

    if (data.Response === "True") {
      renderMovieDetails(data);
    } else {
      detailsContainer.innerHTML = `<p class="text-red-500 font-bold">${data.Error}</p>`;
    }
  } catch (error) {
    console.error("Error:", error);
    detailsContainer.innerHTML = `<p class="text-red-500">Failed to fetch details.</p>`;
  }
}

function renderMovieDetails(movie) {
  const posterUrl =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : posterPlaceholder;

  const imdbUrl = `https://www.imdb.com/title/${encodeURIComponent(movie.imdbID)}/`;

  const justWatchUrl = new URL("https://www.justwatch.com/in/search");
  justWatchUrl.searchParams.set("q", movie.Title);


  detailsContainer.innerHTML = `
    <div class="flex flex-col md:flex-row gap-6 bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
      <img src="${posterUrl}" alt="${movie.Title}" class="w-full md:w-72 rounded-xl object-cover">
      
      <div class="flex flex-col gap-3 flex-1">
        <h1 class="text-3xl font-bold text-yellow-400">${movie.Title} <span class="text-lg text-gray-400">(${movie.Year})</span></h1>
        
        <div class="flex flex-wrap gap-2 text-sm">
          <span class="bg-yellow-500 text-black font-bold px-2.5 py-1 rounded-lg">⭐ IMDb: ${movie.imdbRating}</span>
          <span class="bg-zinc-800 px-2.5 py-1 rounded-lg">${movie.Runtime}</span>
          <span class="bg-zinc-800 px-2.5 py-1 rounded-lg">${movie.Rated}</span>
          <span class="bg-zinc-800 px-2.5 py-1 rounded-lg">${movie.Genre}</span>
        </div>

        <p class="text-gray-300 mt-2 leading-relaxed">${movie.Plot}</p>

        <div class="mt-2 space-y-1 text-sm text-gray-300">
          <p><strong class="text-white">Director:</strong> ${movie.Director}</p>
          <p><strong class="text-white">Writers:</strong> ${movie.Writer}</p>
          <p><strong class="text-white">Actors:</strong> ${movie.Actors}</p>
          <p><strong class="text-white">Box Office:</strong> ${movie.BoxOffice}</p>
          <p><strong class="text-white">Awards:</strong> ${movie.Awards}</p>
        </div>

        <!-- Action / Watch & Download Buttons -->
        <div class="mt-4 pt-4 border-t border-zinc-800 flex flex-wrap gap-3">
          <a href="${justWatchUrl}" target="_blank" rel="noopener noreferrer" 
             class="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-semibold px-5 py-2.5 rounded-xl transition">
            <span>Watch on JustWatch</span>
          </a>

          <a href="${imdbUrl}" target="_blank" rel="noopener noreferrer" 
             class="inline-flex items-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-5 py-2.5 rounded-xl transition">
            <span>IMDb Movie Page</span>
          </a>
        </div>
      </div>
    </div>
  `;

  const poster = detailsContainer.querySelector("img");
  poster.addEventListener("error", () => {
    if (poster.dataset.fallbackApplied) return;
    poster.dataset.fallbackApplied = "true";
    poster.src = posterPlaceholder;
    poster.alt = "Poster unavailable";
  });
}

fetchMovie();
