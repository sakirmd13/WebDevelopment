
import React from "react";
import { Link } from "react-router-dom";

// RecipeCard component parent component se recipe ka data receive karta hai
function RecipeCard({ recipe }) {

  // Destructuring:
  // Recipe object ke andar se required properties ko alag variables me nikal rahe hain
  const {
    prepTimeMinutes, // Recipe prepare karne me kitne minutes lagenge
    cookTimeMinutes, // Recipe cook karne me kitne minutes lagenge
    image,           // Recipe ki image ka URL
    name,            // Recipe ka naam
    cuisine,         // Recipe kis type ki cuisine hai
    difficulty,      // Recipe banane ka difficulty level
    rating,          // Recipe ki user rating
  } = recipe;

  // Total time calculate kar rahe hain
  // Preparation time + Cooking time = Total time
  const totalTime = prepTimeMinutes + cookTimeMinutes;

  // JSX return kar rahe hain jisme recipe card ka UI banega
  return (

    // Link component:
    // Puri recipe card ko clickable bana raha hai
    // User card par click karega to /recipe/recipeId URL open hoga
    <Link
      to={`/recipe/${recipe.id}`}
      className="bg-card border border-border rounded-md hover:border-accent overflow-hidden flex flex-col"
    >

      {/* Recipe ki image show kar rahe hain */}
      {/* src me image URL aur alt me recipe ka naam diya hai */}
      <img src={image} alt={name} className="h-48 w-full object-cover" />

      {/* Recipe card ka content section */}
      <div className="p-4 flex flex-col flex-1">

        {/* Recipe ka naam display kar rahe hain */}
        <h3 className="font-serif font-bold text-lg text-text mb-1">
          {name}
        </h3>

        {/* Recipe ki cuisine aur difficulty show kar rahe hain */}
        <p className="text-sm text-muted mb-3">
          {cuisine} - {difficulty}
        </p>

        {/* Rating aur total cooking time ka section */}
        {/* mt-auto content ko card ke bottom me push karta hai */}
        <div className="mt-auto flex justify-between items-center text-sm">

          {/* Recipe rating show kar rahe hain */}
          <span className="flex items-center gap-1 font-medium">

            {/* Rating ke liye star SVG icon */}
            <svg className="w-4 h-4 fill-accent" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>

            {/* Dynamic rating value show hogi */}
            {rating}
          </span>

          {/* Total preparation aur cooking time show kar rahe hain */}
          <span className="flex items-center gap-1 text-muted">

            {/* Time ke liye clock SVG icon */}
            <svg
              className="w-4 h-4 stroke-muted fill-none"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>

            {/* Calculated total time display hoga */}
            {totalTime} mins
          </span>
        </div>
      </div>
    </Link>
  );
}

// RecipeCard component ko dusri files me use karne ke liye export kar rahe hain
export default RecipeCard;
