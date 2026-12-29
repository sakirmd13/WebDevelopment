import axios from "axios";
import { useEffect, useState } from "react";
import RecipeCard from "../Components/RecipeCard";

// Home component: fetches, searches, and displays a paginated list of recipes
function Home() {
  // State to store the currently loaded recipes
  const [recipes, setRecipes] = useState([]);
  // State to track the total number of recipes available on the server
  const [total, setTotal] = useState(0);
  // State to store the active search query string
  const [search, setSearch] = useState("");

  // Fetch paginated recipes from the API (supports both default list and search)
  async function fetchRecipes(skipCount, query) {
    try {
      // Base URL for fetching all recipes with pagination
      let url = `https://dummyjson.com/recipes?limit=6&skip=${skipCount}`;

      // Switch to the search endpoint if a search query is provided
      if (query) {
        url = `https://dummyjson.com/recipes/search?limit=6&skip=${skipCount}&q=${query}`;
      }

      const { data } = await axios.get(url);

      // Replace recipes on a fresh fetch/search (skipCount === 0), otherwise append new items
      setRecipes((prev) =>
        skipCount === 0 ? data.recipes : [...prev, ...data.recipes],
      );
      setTotal(data.total);
    } catch (error) {
      // Handle API or network errors silently (consider adding error state/logging here)
    }
  }

  // Load the initial batch of 6 recipes when the component mounts
  useEffect(() => {
    fetchRecipes(0);
  }, []);

  // Handle search form submission
  function handelSearch(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    let query = form.get("query").trim();
    setSearch(query);

    // Fetch matching recipes starting from the first page if query is non-empty
    if (query) {
      fetchRecipes(0, query);
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      {/* Search Bar Form */}
      <form
        className="flex gap-2 max-w-md mx-auto mb-8"
        onSubmit={handelSearch}
      >
        <input
          type="text"
          name="query"
          placeholder="Search recipes..."
          className="flex-1 border border-border rounded px-3 py-2 bg-card text-text outline-none focus:border-accent"
        />
        <button
          type="submit"
          className="bg-accent hover:bg-accent-hover text-white rounded px-4 py-2 font-medium"
        >
          Search
        </button>
      </form>

      {/* Empty State Message when no recipes match */}
      {recipes.length === 0 && (
        <p className="text-center py-6 text-muted">{`No recipes found for ${search}`}</p>
      )}

      {/* Responsive Grid of Recipe Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      {/* Pagination Button: shown only if more recipes are available to load */}
      {recipes.length < total && (
        <div className="text-center mt-8">
          <button
            type="button"
            className="bg-accent hover:bg-accent-hover text-white rounded px-6 py-2 font-medium"
            onClick={() => fetchRecipes(recipes.length, search)}
          >
            Load More
          </button>
        </div>
      )}
    </main>
  );
}

export default Home;
