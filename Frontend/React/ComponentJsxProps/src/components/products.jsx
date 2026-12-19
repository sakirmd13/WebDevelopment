
import Product from "./Product";

const Products = ({ products }) => {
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">

        {/* Products Array ko map karke Product components render karna */}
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
