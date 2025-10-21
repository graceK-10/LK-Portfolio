import { useState, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import kumaLogo from "../assets/kuma_logo.jpeg";

const Header = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const location = useLocation();
  const { user } = useContext(UserContext);
  const role = user?.role ?? null;

  const dashboardPath =
    role === "admin" ? "/admin" : role === "editor" ? "/editor" : "/";

  const isActive = (path) =>
    location.pathname === path || location.pathname.startsWith(path + "/");

  return (
    <section className="flex justify-center w-full">
      {/* Centered header container */}
<nav
  className="relative bg-white border border-gray-200 rounded-xl shadow-md z-50 flex items-center justify-between w-full"
  style={{ margin: "15px 15px", padding: "10px" }}
>
        {/* Left: Logo */}
        <Link to="/" className="inline-flex items-center gap-2 pl-4">
          <img className="h-16 w-auto rounded-lg" src={kumaLogo} alt="Kuma" />
        </Link>

        {/* Center nav */}
        <ul className="hidden xl:flex lg:w-auto lg:space-x-12 absolute left-1/2 -translate-x-1/2">
          <li>
            <Link
              className={`inline-block text-xl font-medium ${
                isActive(dashboardPath)
                  ? "text-[#9b9324]"
                  : "text-gray-800 hover:text-[#9b9324]"
              }`}
              to={dashboardPath}
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              className={`inline-block text-xl font-medium ${
                location.pathname.startsWith("/admin/kuma")
                  ? "text-[#9b9324]"
                  : "text-gray-800 hover:text-[#9b9324]"
              }`}
              to="/admin/kuma"
            >
              Kuma
            </Link>
          </li>
        </ul>

        {/* Right side: Products dropdown */}
        <div className="hidden xl:block pr-4">
          <div className="relative group inline-block">
            <button className="py-2.5 px-4 text-xl font-semibold text-gray-800 hover:text-white bg-gray-100 hover:bg-[#9b9324] rounded-md transition duration-200">
              Products ▾
            </button>
            <ul className="absolute right-0 bg-white text-gray-900 border border-gray-200 rounded shadow-lg mt-2 min-w-[180px] z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
              <li>
                <Link
                  to="/admin/products"
                  className="block px-4 py-2 text-sm hover:bg-gray-100"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/products/categories"
                  className="block px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link
                  to="/admin/products/new"
                  className="block px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Add Product
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="xl:hidden ml-auto pr-2">
          <button
            onClick={() => setMobileNavOpen((v) => !v)}
            className="flex w-12 h-12 items-center justify-center bg-gray-100 hover:bg-gray-200 rounded-md transition duration-200"
            aria-label="Toggle navigation"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 12H21M3 6H21M3 18H21"
                stroke="black"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`fixed top-0 left-0 bottom-0 w-5/6 max-w-md z-50 ${
          mobileNavOpen ? "block" : "hidden"
        }`}
      >
        <div
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 bg-black/30"
        ></div>

        <nav className="relative flex flex-col py-6 px-6 w-full h-full bg-white border-r overflow-y-auto rounded-r-2xl shadow-lg">
          <div className="flex items-center mb-10">
            <Link
              className="mr-auto inline-flex items-center gap-2"
              to="/"
              onClick={() => setMobileNavOpen(false)}
            >
              <img className="h-10 w-auto rounded-lg" src={kumaLogo} alt="Kuma" />
            </Link>
            <button
              onClick={() => setMobileNavOpen(false)}
              aria-label="Close navigation"
            >
              <svg
                className="h-6 w-6 text-gray-600 hover:text-gray-800"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div>

          <ul className="space-y-2">
            <li>
              <Link
                className="block py-3 px-4 rounded-lg text-gray-900 hover:bg-gray-100"
                to={dashboardPath}
                onClick={() => setMobileNavOpen(false)}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link
                className="block py-3 px-4 rounded-lg text-gray-900 hover:bg-gray-100"
                to="/admin/kuma"
                onClick={() => setMobileNavOpen(false)}
              >
                Kuma
              </Link>
            </li>

            {/* Products submenu (simple list on mobile) */}
            <li className="pt-2">
              <div className="px-4 text-xs uppercase tracking-wide text-gray-500">
                Products
              </div>
              <ul className="mt-1 pl-2">
                <li>
                  <Link
                    className="block py-2 px-4 rounded-lg text-gray-900 hover:bg-gray-100"
                    to="/admin/products"
                    onClick={() => setMobileNavOpen(false)}
                  >
                    All Products
                  </Link>
                </li>
                <li>
                  <Link
                    className="block py-2 px-4 rounded-lg text-gray-900 hover:bg-gray-100"
                    to="/admin/products/categories"
                    onClick={() => setMobileNavOpen(false)}
                  >
                    Categories
                  </Link>
                </li>
                <li>
                  <Link
                    className="block py-2 px-4 rounded-lg text-gray-900 hover:bg-gray-100"
                    to="/admin/products/new"
                    onClick={() => setMobileNavOpen(false)}
                  >
                    Add Product
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
};

export default Header;
