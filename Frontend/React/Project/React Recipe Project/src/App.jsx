import { Routes, Route } from "react-router-dom";import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import RecipeCard from "./Components/RecipeCard";
import NotFound from "./Pages/NotFound";
import RecipeDetail from "./Pages/RecipeDetail";
const App = () => {
  return (
    <div className="min-h-screen bg-background text-text font-sans">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipe" element={<RecipeCard />} />
        <Route path="/recipe/:id" element={<RecipeDetail/>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
