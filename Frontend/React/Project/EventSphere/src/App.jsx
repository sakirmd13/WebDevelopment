import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router";
import NotFound from "./Pages/NotFound";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route
          path="/explore"
          element={
            <main className="min-h-[70vh] px-4 py-16">
              <div className="mx-auto max-w-5xl">
                <h1 className="text-3xl font-bold">Explore Gatherings</h1>
                <p className="mt-3 text-stone-600">
                  There are no gatherings to show yet.
                </p>
              </div>
            </main>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
