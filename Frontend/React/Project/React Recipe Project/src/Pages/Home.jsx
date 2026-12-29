import axios from "axios";
import { useEffect, useState } from "react";
import RecipeCard from "../Components/RecipeCard";

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [total, setTotal] = useState(0);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [skip, setSkip] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRecipes() {
      setLoading(true);
      setError("");

      try {
        const endpoint = search
          ? "https://dummyjson.com/recipes/search"
          : "https://dummyjson.com/recipes";
        const { data } = await axios.get(endpoint, {
          params: {
            limit: 6,
            skip,
            ...(search ? { q: search } : {}),
          },
          signal: controller.signal,
        });

        setRecipes((previousRecipes) =>
          skip === 0
            ? data.recipes
            : [...previousRecipes, ...data.recipes],
        );
        setTotal(data.total);
      } catch {
        if (!controller.signal.aborted) {
          setError("We couldn't load recipes. Check your connection and try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchRecipes();
    return () => controller.abort();
  }, [retryCount, search, skip]);

  function handleSearchSubmit(event) {
    event.preventDefault();
    const nextSearch = searchInput.trim();
    if (nextSearch !== search) {
      setRecipes([]);
      setTotal(0);
    }
    setSkip(0);
    setSearch(nextSearch);
  }

  function handleClearSearch() {
    setSearchInput("");
    setRecipes([]);
    setTotal(0);
    setSearch("");
    setSkip(0);
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
<<<<<<< HEAD
      <section className="mb-10 rounded-2xl px-2 py-1 text-center sm:px-10">
=======
      <section className="mb-10 rounded-2xl border border-border bg-card px-6 py-10 text-center sm:px-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
          Find something delicious
        </p>
        <h1 className="font-serif text-3xl font-bold text-text sm:text-5xl">
          Recipes for every table
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Search recipes by name, ingredient, or cuisine, then explore the
          details one dish at a time.
        </p>

>>>>>>> 0c0067e75fa0e392be66aebc13054d63875380d8
        <form
          className="mx-auto mt-7 flex max-w-xl flex-col gap-3 sm:flex-row"
          onSubmit={handleSearchSubmit}
          role="search"
        >
          <label className="sr-only" htmlFor="recipe-search">
            Search recipes
          </label>
          <input
            id="recipe-search"
            type="search"
            name="query"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Try “pasta” or “Italian”"
            className="min-w-0 flex-1 rounded-lg border border-border bg-background px-4 py-3 text-text outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
          <button
            type="submit"
<<<<<<< HEAD
            className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-hover focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-accent"
=======
            className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
>>>>>>> 0c0067e75fa0e392be66aebc13054d63875380d8
          >
            Search recipes
          </button>
          {search && (
            <button
              type="button"
              onClick={handleClearSearch}
<<<<<<< HEAD
              className="rounded-lg border border-border px-4 py-3 font-medium text-text transition hover:bg-background focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-accent"
=======
              className="rounded-lg border border-border px-4 py-3 font-medium text-text transition hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
>>>>>>> 0c0067e75fa0e392be66aebc13054d63875380d8
            >
              Clear
            </button>
          )}
        </form>
      </section>

      <section aria-busy={loading} aria-live="polite">
        <div className="mb-5 flex min-h-8 items-center justify-between gap-4">
          <h2 className="font-serif text-xl font-bold text-text">
            {search ? `Results for “${search}”` : "Popular recipes"}
          </h2>
          {total > 0 && (
            <p className="text-sm text-muted">
              {recipes.length} of {total}
            </p>
          )}
        </div>

        {error && (
          <div
            className="mb-6 flex flex-col items-start justify-between gap-3 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center"
            role="alert"
          >
            <p className="text-text">{error}</p>
            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
              className="font-semibold text-accent underline underline-offset-4"
            >
              Try again
            </button>
          </div>
        )}

        {loading && (
          <p className="py-6 text-center text-muted" role="status">
            {recipes.length ? "Loading more recipes..." : "Finding recipes..."}
          </p>
        )}

        {!loading && !error && recipes.length === 0 && (
          <p className="rounded-lg border border-border bg-card px-4 py-10 text-center text-muted">
            {search
              ? `No recipes found for “${search}”. Try another search.`
              : "No recipes are available right now."}
          </p>
        )}

        {recipes.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}

        {recipes.length < total && recipes.length > 0 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              disabled={loading || Boolean(error)}
              className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
              onClick={() => setSkip(recipes.length)}
            >
              {loading ? "Loading..." : "Load more recipes"}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;
