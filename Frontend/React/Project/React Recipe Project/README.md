# RecipeFinder

RecipeFinder is a responsive React recipe browser built with Vite and Tailwind CSS. It uses the [DummyJSON Recipes API](https://dummyjson.com/recipes) to display recipe cards and detailed recipe information.

## Features

- Browse recipes in a responsive card grid
- Search recipes by name, ingredient, or cuisine
- View cuisine, difficulty, rating, preparation time, and cooking time
- Open a recipe detail page with ingredients and instructions
- Load additional recipes with paginated results
- See loading, empty, and recoverable error states
- Navigate between pages with React Router

## Tech Stack

- React 19
- Vite 8
- React Router
- Tailwind CSS 4
- Axios
- ESLint

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Installation

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## API

Recipe data is fetched from DummyJSON:

- `GET https://dummyjson.com/recipes?limit=6&skip=<count>` - paginated recipe list
- `GET https://dummyjson.com/recipes/search?q=<query>&limit=6&skip=<count>` - recipe search
- `GET https://dummyjson.com/recipes/<id>` - recipe details

An internet connection is required to load recipe data.

## Project Structure

```text
src/
  Components/
    Navbar.jsx
    RecipeCard.jsx
  Pages/
    Home.jsx
    NotFound.jsx
    RecipeDetail.jsx
  App.jsx
  index.css
  main.jsx
```
