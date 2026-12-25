
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ProductListComponent = () => {
  // API se aane wale saare products store honge
  const [products, setProducts] = useState([]);

  // Data load hone tak loading true rahega
  const [loading, setLoading] = useState(true);

  // API mein error aane par uska message store hoga
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProducts() {
      try {
        // DummyJSON API se saare products fetch karo
        const response = await fetch("https://dummyjson.com/products?limit=0");

        // HTTP response successful hai ya nahi check karo
        if (!response.ok) {
          throw new Error("Products fetch nahi ho paaye!");
        }

        // Response ko JSON data mein convert karo
        const data = await response.json();

        // API ke products array ko state mein store karo
        setProducts(data.products);
      } catch (error) {
        // Error ka message state mein save karo
        setError(error.message);
      } finally {
        // Success ho ya error, loading band kar do
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  // Jab tak API data load kar rahi hai
  if (loading) {
    return <h2 className="text-center text-xl">Loading products...</h2>;
  }

  // Agar API se error aaya
  if (error) {
    return <h2 className="text-center text-red-600">{error}</h2>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800 mb-6">
        All Products
      </h1>

      {/* Saare products ko grid mein show karo */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link
            to={`/product-page/${product.id}`}
            key={product.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Product image */}
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-52 object-cover bg-gray-100"
            />

            <div className="p-4">
              {/* Product title */}
              <h2 className="text-lg font-semibold text-slate-800 line-clamp-1">
                {product.title}
              </h2>

              {/* Product category */}
              <p className="text-sm text-gray-500 mt-1">
                {product.category}
              </p>

              {/* Product price and rating */}
              <div className="flex items-center justify-between mt-4">
                <span className="text-xl font-bold text-blue-600">
                  ${product.price}
                </span>

                <span className="text-sm text-yellow-600">
                  ★ {product.rating}
                </span>
              </div>

              <p className="text-sm text-blue-600 font-medium mt-4">
                View Details →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProductListComponent;
