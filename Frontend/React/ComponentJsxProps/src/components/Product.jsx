const Product = ({ id, name, title, price, image, description }) => {
  // Object destructuring props se individual values direct variables ki tarah milti hain.
  // id is component mein card identity ke liye receive hota hai, lekin key parent map() mein use hoti hai.
  return (
    // article product card ke liye semantic HTML element hai.
    // Tailwind utility classes layout, spacing, border, shadow aur hover effect define karti hain.
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
      {/* Product Image */}
      <div className="h-52 w-full bg-slate-100 overflow-hidden">
        {/* src image URL aur alt meaningful image description provide karta hai. */}
        {/* loading="lazy" image ko tab load karta hai jab wo viewport ke paas aaye. */}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
          loading="lazy"
        />
      </div>

      {/* Product Content */}
      <div className="p-5 flex flex-col grow">
        <span className="text-xs font-semibold text-teal-700 uppercase tracking-wider mb-1">
          {name}
        </span>

        <h2 className="text-lg font-bold text-slate-900 mb-2 line-clamp-1">
          {title}
        </h2>

        <p className="text-sm text-slate-600 mb-4 line-clamp-2">
          {description}
        </p>

        {/* Price & Action Button */}
        {/* mt-auto card ke andar button area ko bottom mein push karta hai, jab cards ki height alag ho. */}
        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xl font-bold text-slate-900">₹{price}</span>

          <button
            type="button"
            className="bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition cursor-pointer"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default Product;
