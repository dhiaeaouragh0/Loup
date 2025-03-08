import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="bg-gray-900/80 text-white h-[7vh] shadow-lg fixed top-0 left-0 w-full z-50 flex items-center">
      <div className="container mx-auto max-w-screen-lg flex justify-between items-center px-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-red-600 hover:text-red-400 transition">
          Loup-Garou
        </Link>

        {/* Menu burger pour mobile */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-2xl">
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Liens de navigation */}
        <ul className={`md:flex md:space-x-6 absolute md:relative top-16 md:top-0 left-0 w-full md:w-auto bg-gray-800/40 md:bg-transparent p-6 md:p-0 transition-all duration-300 ease-in 
          ${isOpen ? "block" : "hidden md:flex"}`}>
          {[
            { name: "Accueil", path: "/" },
            { name: "Partie", path: "/game" },
            { name: "Rôles", path: "/roles" }
          ].map(({ name, path }) => (
            <li key={path} className="group text-lg">
              <Link
                to={path}
                className={`relative block px-3 py-2 rounded-md transition duration-300 ${
                  location.pathname === path ? "text-red-500" : "text-gray-300 hover:text-red-400"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {name}
                <span className="absolute left-0 bottom-0 w-0 h-1 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
