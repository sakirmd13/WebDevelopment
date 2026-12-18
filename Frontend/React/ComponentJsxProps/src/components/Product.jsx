const products = [
  {
    id: 1,
    name: "Classic Cotton T-Shirt",
    title: "Men's Premium White Crew Neck Cotton T-Shirt",
    price: 799,
    image: "/products/tshirt.svg",
    description:
      "100% pure breathable cotton se bana comfortable aur lightweight white t-shirt, daily wear ke liye best.",
  },
  {
    id: 2,
    name: "Wireless Headphones",
    title: "Noise Cancelling Over-Ear Bluetooth Headphones",
    price: 2499,
    image: "/products/headphones.svg",
    description:
      "Deep bass, active noise cancellation aur 30 ghante ki battery life ke saath aane wale wireless headphones.",
  },
  {
    id: 3,
    name: "Running Sneakers",
    title: "Lightweight Breathable Mesh Sports Running Shoes",
    price: 1899,
    image: "/products/sneakers.svg",
    description:
      "Cushioned sole aur air-mesh fabric ke saath running aur gym workouts ke liye design kiye gaye shoes.",
  },
  {
    id: 4,
    name: "Smart Watch",
    title: "AMOLED Display Fitness & Heart Rate Smart Watch",
    price: 3299,
    image: "/products/watch.svg",
    description:
      "Water-resistant design, heart rate monitor, step counter aur call notifications ke saath smart watch.",
  },
  {
    id: 5,
    name: "Travel Backpack",
    title: "Waterproof Laptop & Everyday Travel Backpack (30L)",
    price: 1299,
    image: "/products/backpack.svg",
    description:
      "15.6-inch laptop compartment, multiple pockets aur waterproof material ke saath durable backpack.",
  },
  {
    id: 6,
    name: "Ceramic Coffee Mug",
    title: "Matte Finish Handcrafted Ceramic Coffee Mug (350ml)",
    price: 349,
    image: "/products/mug.svg",
    description:
      "Microwave aur dishwasher safe matte black ceramic mug, chai aur coffee lovers ke liye.",
  },
];

const Product = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      {/* Responsive Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <article
            key={product.id}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between"
          >
            {/* Product Image */}
            <div className="h-52 w-full bg-slate-100 overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
                loading="lazy"
              />
            </div>

            {/* Product Content */}
            <div className="p-5 flex flex-col grow">
              <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider mb-1">
                {product.name}
              </span>

              <h2 className="text-lg font-bold text-slate-900 mb-2 line-clamp-1">
                {product.title}
              </h2>

              <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                {product.description}
              </p>

              {/* Price & Action Button */}
              <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xl font-bold text-slate-900">
                  ₹{product.price}
                </span>

                <button
                  type="button"
                  className="bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Product;
