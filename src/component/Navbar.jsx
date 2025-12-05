import { signOut } from "firebase/auth";
import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, NavLink } from "react-router";
import auth from "../firebase/firebase.config";
import { AuthContext } from "../Provider/AuthProvider";

const Navbar = () => {
  const { user } = useContext(AuthContext);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        toast.success("Logged out successfully!");
      })
      .catch(() => {
        toast.error("Failed to logout. Please try again.");
      });
  };

  const navLinkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
      isActive ? "bg-primary text-primary-content" : "hover:bg-base-200"
    }`;

  return (
    <nav className="bg-base-100/90 backdrop-blur-xl shadow-lg sticky top-0 z-50 border-b border-base-content/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="dropdown lg:hidden">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-xl z-50 mt-3 w-52 p-3 shadow-xl border border-base-content/10"
              >
                <li>
                  <NavLink to="/" className={navLinkClass}>
                    Home
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/services" className={navLinkClass}>
                    Pets & Supplies
                  </NavLink>
                </li>
                {user && (
                  <>
                    <li>
                      <NavLink to="/add-services" className={navLinkClass}>
                        Add Listing
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/my-services" className={navLinkClass}>
                        My Listings
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/my-orders" className={navLinkClass}>
                        My Orders
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/profile" className={navLinkClass}>
                        My Profile
                      </NavLink>
                    </li>
                  </>
                )}
              </ul>
            </div>

            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                <span className="text-xl">🐾</span>
              </div>
              <span className="text-xl font-bold text-base-content">
                Paw<span className="text-primary">Mart</span>
              </span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-1">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/services" className={navLinkClass}>
              Pets & Supplies
            </NavLink>
            {user && (
              <>
                <NavLink to="/add-services" className={navLinkClass}>
                  Add Listing
                </NavLink>
                <NavLink to="/my-services" className={navLinkClass}>
                  My Listings
                </NavLink>
                <NavLink to="/my-orders" className={navLinkClass}>
                  My Orders
                </NavLink>
                <NavLink to="/profile" className={navLinkClass}>
                  My Profile
                </NavLink>
              </>
            )}
          </div>

          <div className="flex items-center gap-5">
            {user ? (
              <div className="dropdown dropdown-end mr-2">
                <div
                  tabIndex={0}
                  role="button"
                  className="avatar cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-100">
                    <img
                      src={user.photoURL || "https://i.pravatar.cc/150?img=3"}
                      alt={user.displayName || "User"}
                    />
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="dropdown-content menu bg-base-100 rounded-xl z-50 mt-3 w-52 p-3 shadow-lg border border-base-200"
                >
                  <li className="menu-title px-2 py-1">
                    <span className="text-base-content font-semibold">
                      {user.displayName || "User"}
                    </span>
                  </li>
                  <li>
                    <button
                      onClick={handleSignOut}
                      className="text-error hover:bg-error/10"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                        />
                      </svg>
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="btn btn-ghost btn-sm">
                  Login
                </Link>
                <Link to="/signup" className="btn btn-primary btn-sm">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Theme Toggle */}
            <button
              onClick={handleThemeToggle}
              className="btn btn-ghost btn-circle swap swap-rotate"
              aria-label="Toggle theme"
            >
              {theme === "nord" ? (
                <svg
                  className="w-6 h-6"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M12 2v2"></path>
                  <path d="M12 20v2"></path>
                  <path d="m4.93 4.93 1.41 1.41"></path>
                  <path d="m17.66 17.66 1.41 1.41"></path>
                  <path d="M2 12h2"></path>
                  <path d="M20 12h2"></path>
                  <path d="m6.34 17.66-1.41 1.41"></path>
                  <path d="m19.07 4.93-1.41 1.41"></path>
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
