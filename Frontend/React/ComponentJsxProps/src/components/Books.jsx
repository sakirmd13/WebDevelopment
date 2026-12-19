import Product from "./Product";
// Ye array books ka local data source hai.
// Books component map() ke through har book ke liye ek Product card banata hai.
const booksData = [
  // Har object ek book ka complete data batata hai: identity, title, price, image aur description.
  {
    id: 1,
    name: "Atomic Habits",
    title: "Atomic Habits: An Easy & Proven Way to Build Good Habits",
    price: 499,
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80",
    description:
      "James Clear ki popular book jo small habits ke through life mein big improvements lana sikhati hai.",
  },
  {
    id: 2,
    name: "The Psychology of Money",
    title: "The Psychology of Money by Morgan Housel",
    price: 399,
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
    description:
      "Money, wealth, savings aur financial decisions ke psychology ko simple stories ke through samjhati hai.",
  },
  {
    id: 3,
    name: "Rich Dad Poor Dad",
    title: "Rich Dad Poor Dad: What the Rich Teach Their Kids",
    price: 349,
    image:
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80",
    description:
      "Robert Kiyosaki ki book jo financial education, assets, liabilities aur wealth building ke concepts sikhati hai.",
  },
  {
    id: 4,
    name: "Deep Work",
    title: "Deep Work: Rules for Focused Success",
    price: 450,
    image:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80",
    description:
      "Cal Newport ki book jo distraction-free concentration aur productive working habits develop karne mein help karti hai.",
  },
  {
    id: 5,
    name: "The Alchemist",
    title: "The Alchemist: A Novel by Paulo Coelho",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&w=800&q=80",
    description:
      "Ek inspiring novel jo dreams, personal journey aur apne goals ko follow karne ka message deti hai.",
  },
  {
    id: 6,
    name: "Think and Grow Rich",
    title: "Think and Grow Rich by Napoleon Hill",
    price: 399,
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80",
    description:
      "Success, mindset, goal setting aur personal achievement ke principles explain karti hai.",
  },
];
const Books = () => {
  return (
    // section ek semantic container hai jo books section ko independent area banata hai.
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
      {/* Grid mobile par 1 column, small screen par 2, large par 3 aur extra-large par 4 columns deta hai. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">

        {/* Products Array ko map karke Product components render karna */}
        {/* Destructuring har book object se Product ko dene wali values alag variables mein nikalti hai. */}
        {/* key={id} React ko bataata hai ki har render mein kaunsa book card kis item se match karta hai. */}
        {booksData.map(({ id, name, title, price, image, description }) => {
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


export default Books;
