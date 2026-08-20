import {
  ChefHat,
  Search,
  Heart,
  Moon,
  User,
  Refrigerator,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 text-left"
        >
          <div className="bg-green-100 p-2 rounded-xl">
            <ChefHat className="text-green-600 w-7 h-7" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              FridgeChef
            </h1>

            <p className="text-xs text-gray-500">
              Cook with what you have
            </p>
          </div>
        </button>

        {/* Links */}
        <ul className="hidden md:flex items-center gap-7 text-gray-700 font-medium">

          <li>
            <button
              onClick={() => navigate("/")}
              className="hover:text-green-600 transition"
            >
              Home
            </button>
          </li>

          <li>
            <button
              onClick={() => navigate("/recipes")}
              className="hover:text-green-600 transition"
            >
              Recipes
            </button>
          </li>

          {/* My Fridge */}
          <li>
            <button
              onClick={() => navigate("/my-fridge")}
              className="flex items-center gap-1.5 hover:text-green-600 transition"
            >
              <Refrigerator size={18} />
              My Fridge
            </button>
          </li>

          <li>
            <button
              onClick={() => navigate("/ingredients")}
              className="hover:text-green-600 transition"
            >
              Ingredients
            </button>
          </li>

          <li>
            <button
              onClick={() => navigate("/favorites")}
              className="hover:text-green-600 transition"
            >
              Favorites
            </button>
          </li>

        </ul>

        {/* Icons */}
        <div className="flex items-center gap-4">

          {/* Search */}
          <button
            onClick={() => navigate("/ingredients")}
            className="text-gray-600 hover:text-green-600 transition"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Favorites */}
          <button
            onClick={() => navigate("/favorites")}
            className="text-gray-600 hover:text-green-600 transition"
          >
            <Heart className="w-5 h-5" />
          </button>

          {/* Dark Mode - currently visual only */}
          <button
            className="text-gray-600 hover:text-green-600 transition"
          >
            <Moon className="w-5 h-5" />
          </button>

          {/* User */}
          <button
            className="text-gray-600 hover:text-green-600 transition"
          >
            <User className="w-5 h-5" />
          </button>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;