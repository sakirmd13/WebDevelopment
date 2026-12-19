
import Product from "./Product";

// Destructuring products prop ko leta hai aur missing value ki situation mein empty array default use karta hai.
const Products = ({ products=[] }) => {
  // props ka default value [] hai, isliye products missing ho toh .map() crash nahi karega.
  return (
    // Main Container: Full width + responsive padding
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {/* Products Heading */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Our Products
        </h1>

        <p className="text-sm sm:text-base text-slate-500 mt-2">
          Explore our latest collection
        </p>
      </div>

      {/* Responsive Grid Layout */}
      {/* Tailwind ke responsive prefixes breakpoint badhne par columns ki sankhya badhate hain. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">

        {/* Products Array ko map karke Product components render karna */}
        {/* map() har product ke liye ek reusable Product component banata hai. */}
        {/* id ko key dene se React list items ko efficiently track aur update karta hai. */}
        {products.map(({ id, name, title, price, image, description }) => {
          return (
            <Product
              key={id}
              id={id}
              name={name}
              title={title}
              price={price}
              image={image}
              description={description}
            />
          );
        })}

      </div>
    </section>
  );
};

export default Products;
