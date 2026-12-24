import React, { useEffect, useState } from "react";
import axios from "axios";

const Axios = () => {
  // API se aane wale products ko store karne ke liye state.
  const [products, setProducts] = useState([]);

  // API data load ho raha hai ya nahi, ye track karega.
  const [isLoading, setIsLoading] = useState(true);

  // API call mein koi error aata hai toh usko store karega.
  const [error, setError] = useState("");
  
  // ==================================================
  // 1. GET PRODUCTS FUNCTION
  // ==================================================

  async function getProducts() {
    try {
      // API ko GET request bhej rahe hain.
      const response = await axios.get(
        "https://dummyjson.com/products?limit=0"
      );

      // Response ke andar se products array nikal rahe hain.
      setProducts(response.data.products);
    } catch (error) {
      // API request fail hone par error message store hoga.
      setError(error.message);
    } finally {
      // Request complete hone ke baad loading band hogi.
      setIsLoading(false);
    }
  }

  // ==================================================
  // 2. USE EFFECT
  // ==================================================

  useEffect(() => {
    // Component mount hone par API function call hoga.
    getProducts();
  }, []);

  // ==================================================
  // 3. CONDITIONAL RENDERING
  // ==================================================

  // Jab tak API data load ho raha hai.
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="w-12 h-12 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <h2 className="text-lg font-semibold text-slate-700">
          Loading Products...
        </h2>
      </div>
    );
  }

  // Agar API request fail ho gayi.
  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <h2 className="text-lg font-bold text-red-700 mb-1">
            Something went wrong
          </h2>
          <p className="text-sm text-red-600">Error: {error}</p>
        </div>
      </div>
    );
  }

  // ==================================================
  // 4. DISPLAY PRODUCTS
  // ==================================================

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Products List</h1>
          <span className="text-sm font-medium text-slate-600 bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-sm">
            Total: {products.length} items
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-slate-300 transition duration-200"
            >
              <div>
                <div className="h-48 w-full bg-slate-100/70 rounded-lg flex items-center justify-center p-4 mb-4">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
                  />
                </div>

                <span className="inline-block text-xs font-semibold text-teal-700 uppercase tracking-wider mb-1">
                  {product.category}
                </span>

                <h2 className="text-base font-bold text-slate-900 line-clamp-1 mb-2">
                  {product.title}
                </h2>

                <p className="text-sm text-slate-600 line-clamp-2 mb-4">
                  {product.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-slate-900">
                  ${product.price}
                </h3>
                <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded">
                  ★ {product.rating}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Axios;
