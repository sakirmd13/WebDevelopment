
import { Outlet, Link } from "react-router-dom";

const NavBarComponentWithLink = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navigation menu */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Brand / Logo */}
            <div className="text-xl font-bold text-blue-600 tracking-tight">
              MyApp
            </div>

            {/* Links */}
            <ul className="flex items-center space-x-2 sm:space-x-4">

              {/* Home route par navigate karega */}
              <li>
                <Link
                  to="/"
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                >
                  Home
                </Link>
              </li>

              {/* Product Page route par navigate karega */}
              <li>
                <Link
                  to="/product-page"
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                >
                  Product Page
                </Link>
              </li>

              {/* About Us route par navigate karega */}
              <li>
                <Link
                  to="/about-us"
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                >
                  About us
                </Link>
              </li>

            </ul>
          </div>
        </div>
      </nav>

      {/* Nested child route ka component yahan render hoga */}
      <main className="grow max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default NavBarComponentWithLink;
