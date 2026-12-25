
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const ProductDetailsComponent = () => {
  // URL se product ki id nikalo
  const { id } = useParams();

  // Selected product ki details store hongi
  const [product, setProduct] = useState(null);

  // API data load hone tak loading true rahega
  const [loading, setLoading] = useState(true);

  // Error message store hoga
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProductDetails() {
      try {
        // URL mein mili id se particular product fetch karo
        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found!");
        }

        const data = await response.json();

        // Particular product ki details state mein save karo
        setProduct(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    getProductDetails();
  }, [id]);

  if (loading) {
    return <h2 className="text-center text-xl">Loading product details...</h2>;
  }

  if (error) {
    return (
      <div className="text-center">
        <h2 className="text-xl text-red-600">{error}</h2>
        <Link to="/product-page" className="text-blue-600 underline mt-4 inline-block">
          Back to Products
        </Link>
      </div>
    );
  }

  if (!product) {
    return <h2>Product not found!</h2>;
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <Link
        to="/product-page"
        className="text-blue-600 font-medium hover:underline"
      >
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        {/* Product image */}
        <div className="bg-gray-100 rounded-xl p-4">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-80 object-contain"
          />
        </div>

        {/* Product information */}
        <div>
          <p className="text-sm text-blue-600 uppercase font-semibold">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold text-slate-800 mt-2">
            {product.title}
          </h1>

          <p className="text-gray-600 mt-4">
            {product.description}
          </p>

          <p className="text-3xl font-bold text-blue-600 mt-6">
            ${product.price}
          </p>

          <div className="space-y-3 mt-6 text-slate-700">
            <p><strong>Brand:</strong> {product.brand || "Not available"}</p>
            <p><strong>Rating:</strong> ★ {product.rating}</p>
            <p><strong>Stock:</strong> {product.stock}</p>
            <p><strong>Availability:</strong> {product.availabilityStatus}</p>
            <p><strong>Discount:</strong> {product.discountPercentage}%</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsComponent;
