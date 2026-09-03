import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const ingredients = [
  { name: "Chicken", icon: "🍗" },
  { name: "Beef", icon: "🥩" },
  { name: "Ground Beef", icon: "🥩" },
  { name: "Salmon", icon: "🐟" },
  { name: "Shrimp", icon: "🍤" },

  { name: "Egg", icon: "🥚" },
  { name: "Milk", icon: "🥛" },
  { name: "Cheese", icon: "🧀" },
  { name: "Yogurt", icon: "🥣" },
  { name: "Butter", icon: "🧈" },

  { name: "Tomato", icon: "🍅" },
  { name: "Onion", icon: "🧅" },
  { name: "Garlic", icon: "🧄" },
  { name: "Potato", icon: "🥔" },
  { name: "Sweet Potato", icon: "🍠" },

  { name: "Carrot", icon: "🥕" },
  { name: "Bell Pepper", icon: "🫑" },
  { name: "Cucumber", icon: "🥒" },
  { name: "Zucchini", icon: "🥒" },
  { name: "Eggplant", icon: "🍆" },

  { name: "Spinach", icon: "🥬" },
  { name: "Mushroom", icon: "🍄" },
  { name: "Broccoli", icon: "🥦" },
  { name: "Peas", icon: "🫛" },
  { name: "Corn", icon: "🌽" },

  { name: "Rice", icon: "🍚" },
  { name: "Pasta", icon: "🍝" },
  { name: "Bread", icon: "🍞" },
  { name: "Tortilla", icon: "🌯" },
  { name: "Beans", icon: "🫘" },

  { name: "Avocado", icon: "🥑" },
  { name: "Lemon", icon: "🍋" },
  { name: "Chili", icon: "🌶️" },
  { name: "Parsley", icon: "🌿" },
  { name: "Coconut Milk", icon: "🥥" },
  { name: "Mozzarella", icon: "🧀" },
];

const FindIngredients = () => {
  const navigate = useNavigate();

  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [search, setSearch] = useState("");

  const handleIngredientClick = (item) => {
    const alreadySelected = selectedIngredients.some(
      (ingredient) => ingredient.name === item.name
    );

    if (alreadySelected) {
      setSelectedIngredients(
        selectedIngredients.filter(
          (ingredient) => ingredient.name !== item.name
        )
      );
    } else {
      setSelectedIngredients([
        ...selectedIngredients,
        item,
      ]);
    }
  };

  const handleFindRecipes = () => {
    localStorage.setItem(
      "selectedIngredients",
      JSON.stringify(selectedIngredients)
    );

    navigate("/recipes");
  };

  const filteredIngredients = ingredients.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="min-h-screen bg-[#F8FAF5] py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-gray-900">
            What's in your fridge?
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Select the ingredients you already have to discover delicious recipes.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-10">
          <Search
            size={22}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search ingredients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-14 pr-4 py-4 rounded-2xl border border-gray-300 bg-white shadow-sm outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Ingredients */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

          {filteredIngredients.map((item) => {
            const isSelected = selectedIngredients.some(
              (ingredient) => ingredient.name === item.name
            );

            return (
              <button
                key={item.name}
                onClick={() => handleIngredientClick(item)}
                className={`flex items-center gap-3 rounded-2xl p-4 shadow-sm transition-all duration-300 border ${isSelected
                  ? "bg-green-600 text-white border-green-600 shadow-lg"
                  : "bg-white text-gray-800 border-gray-200 hover:bg-green-50 hover:border-green-500"
                  }`}
              >
                <span className="text-2xl">
                  {item.icon}
                </span>

                <span className="font-medium text-base">
                  {item.name}
                </span>

                {isSelected && (
                  <span className="ml-auto text-lg">
                    ✓
                  </span>
                )}
              </button>
            );
          })}

        </div>

        {/* Selected Ingredients */}
        <div className="mt-12">

          <h3 className="text-2xl font-semibold mb-4">
            Selected Ingredients
          </h3>

          {selectedIngredients.length === 0 ? (
            <p className="text-gray-400">
              No ingredients selected yet.
            </p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {selectedIngredients.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-full"
                >
                  <span>
                    {item.icon} {item.name}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleIngredientClick(item)}
                    className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-green-700 font-bold hover:bg-gray-100 transition"
                  >
                    ×
                  </button>
                </div>
              ))}


            </div>
          )}

        </div>

        {/* Find Recipes */}
        <div className="flex justify-end mt-12">

          <button
            onClick={handleFindRecipes}
            disabled={selectedIngredients.length === 0}
            className={`px-10 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 shadow-lg ${selectedIngredients.length === 0
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-green-700 hover:bg-green-800 text-white"
              }`}
          >
            Find Recipes →
          </button>

        </div>

      </div>
    </section>
  );
};

export default FindIngredients;