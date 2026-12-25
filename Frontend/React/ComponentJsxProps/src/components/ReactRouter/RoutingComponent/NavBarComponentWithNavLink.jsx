import { Outlet, NavLink } from "react-router-dom";

const NavBarComponentWithNavLink = () => {
  // Active aur inactive links ke liye dynamic Tailwind classes
  const navLinkStyles = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "bg-blue-600 text-white shadow-sm"
        : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
    }`;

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
              {/* Click karne par Home route par navigate hoga */}
              <li>
                <NavLink to="/" className={navLinkStyles}>
                  Home
                </NavLink>
              </li>

              {/* Click karne par Product Page route par navigate hoga */}
              <li>
                <NavLink to="/product-page" className={navLinkStyles}>
                  Product Page
                </NavLink>
              </li>

              {/* Click karne par About Us route par navigate hoga */}
              <li>
                <NavLink to="/about-us" className={navLinkStyles}>
                  About us
                </NavLink>
              </li>
              <li>
                <NavLink to="/dashboard" className={navLinkStyles}>
                  Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink to="/login" className={navLinkStyles}>
                  Login
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Outlet nested child route ke component ko render karta hai */}
      <main className="grow max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default NavBarComponentWithNavLink;
