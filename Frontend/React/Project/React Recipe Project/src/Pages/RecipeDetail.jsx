import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
function RecipeDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errormessage, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRecipe() {
      setLoading(true);
      setError("");

      try {
        const { data } = await axios.get(
          `https://dummyjson.com/recipes/${id}`,
          { signal: controller.signal },
        );
        setRecipe(data);
      } catch {
        if (!controller.signal.aborted) {
          setError("Could not load recipe details. Please try again");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchRecipe();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <p className="text-center py-6 text-muted">Loading...</p>;
  }

  if (errormessage) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Link
          to="/"
          className="text-accent hover:underline inline-flex items-center gap-1 mb-6"
        >
          <svg
            className="w-4 h-4 stroke-current fill-none"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Home
        </Link>

        <div className="flex flex-col items-center justify-center text-center py-12 px-4 border border-red-200 bg-red-50 rounded-md">
          <svg
            className="w-12 h-12 text-red-500 stroke-current fill-none mb-4"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <h2 className="font-serif text-xl font-bold text-red-700 mb-1">
            Something went wrong
          </h2>
          <p className="text-red-600 text-sm">{errormessage||"Recipe not found."}</p>
        </div>
      </main>
    );
  }

  const {
    name,
    image,
    cuisine,
    difficulty,
    rating,
    reviewCount,
    prepTimeMinutes,
    cookTimeMinutes,
    servings,
    caloriesPerServing,
    tags,
    mealType,
    ingredients,
    instructions,
  } = recipe;

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <Link
        to="/"
        className="text-accent hover:underline inline-flex items-center gap-1 mb-6"
      >
        <svg
          className="w-4 h-4 stroke-current fill-none"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
        Back to Home
      </Link>

      <div className="flex flex-col md:flex-row gap-8 mb-8">
        <img
          src={image}
          alt={name}
          className="w-full md:w-1/2 h-80 object-cover rounded-md border border-border"
        />
        <div className="md:w-1/2 flex flex-col justify-center">
          <h1 className="font-serif text-3xl font-bold text-text mb-2">
            {name}
          </h1>
          <p className="text-muted mb-4">
            {cuisine} - {difficulty}
          </p>

          <div className="flex items-center gap-1 mb-4 font-medium">
            <svg className="w-4 h-4 fill-accent" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span>
              {rating} ({reviewCount} reviews)
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm border-t border-border pt-4 mb-4">
            <p>
              <strong>Prep time:</strong> {prepTimeMinutes} mins
            </p>
            <p>
              <strong>Cook time:</strong> {cookTimeMinutes} mins
            </p>
            <p>
              <strong>Servings:</strong> {servings}
            </p>
            <p>
              <strong>Calories:</strong> {caloriesPerServing} kcal
            </p>
          </div>

          <p className="text-sm text-muted mb-1">
            <strong>Meal Type:</strong> {mealType?.join(", ")}
          </p>
          <p className="text-sm text-muted">
            <strong>Tags:</strong> {tags?.join(", ")}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border pt-8">
        <div>
          <h2 className="font-serif text-xl font-bold mb-4">Ingredients</h2>
          <ul className="list-disc pl-5 space-y-1">
            {ingredients?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-xl font-bold mb-4">Instructions</h2>
          <ol className="list-decimal pl-5 space-y-2">
            {instructions?.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </main>
  );
}

export default RecipeDetail;
