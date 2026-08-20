import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const ShoppingList = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get selected recipe
  const recipe = location.state?.recipe;

  // Get ingredients the user already has
  const savedIngredients = localStorage.getItem(
    "selectedIngredients"
  );

  const selectedIngredients = savedIngredients
    ? JSON.parse(savedIngredients)
    : [];

  // Names of ingredients the user already has
  const myIngredients = selectedIngredients.map((item) =>
    item.name.toLowerCase()
  );

  // Find missing ingredients
  const missingIngredients = recipe
    ? recipe.ingredients.filter(
        (ingredient) =>
          !myIngredients.includes(ingredient.toLowerCase())
      )
    : [];

  // Store bought ingredients
  const [boughtIngredients, setBoughtIngredients] = useState([]);

  // Mark / Unmark ingredient
  const toggleBought = (ingredient) => {
    setBoughtIngredients((prev) => {
      if (prev.includes(ingredient)) {
        return prev.filter((item) => item !== ingredient);
      }

      return [...prev, ingredient];
    });
  };

  // Mark everything as bought
  const markAllAsBought = () => {
    setBoughtIngredients([...missingIngredients]);
  };

  const boughtCount = boughtIngredients.length;
  const totalCount = missingIngredients.length;

  const allBought =
    totalCount > 0 && boughtCount === totalCount;

  return (
    <section className="min-h-screen bg-[#F8FAF5] py-12">
      <div className="max-w-4xl mx-auto px-6">

        {/* Back Button */}
        <button
          onClick={() => navigate("/recipes")}
          className="mb-8 text-green-700 font-semibold hover:text-green-800"
        >
          ← Back to Recipes
        </button>

        {/* Header */}
        <div className="text-center mb-10">

          <p className="text-green-600 font-semibold text-lg mb-2">
            FridgeChef
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Shopping List 🛒
          </h1>

          {recipe ? (
            <p className="text-gray-500 text-lg">
              Ingredients you need for{" "}
              <span className="font-semibold text-gray-700">
                {recipe.name}
              </span>
            </p>
          ) : (
            <p className="text-gray-500 text-lg">
              Add the missing ingredients to your shopping list.
            </p>
          )}

        </div>

        {/* Shopping List Card */}
        <div className="bg-white rounded-3xl shadow-sm p-8">

          {/* Recipe Info */}
          {recipe && (
            <div className="flex items-center gap-4 mb-8 pb-6 border-b">

              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-20 h-20 object-cover rounded-xl"
              />

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {recipe.name}
                </h2>

                <p className="text-gray-500">
                  {totalCount} ingredient
                  {totalCount !== 1 ? "s" : ""} missing
                </p>
              </div>

            </div>
          )}

          {/* No Recipe */}
          {!recipe ? (

            <div className="text-center py-10">

              <div className="text-6xl mb-5">
                🛒
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                No Recipe Selected
              </h2>

              <p className="text-gray-500 mb-6">
                Please choose a recipe first.
              </p>

              <button
                onClick={() => navigate("/recipes")}
                className="bg-green-600 hover:bg-green-700 text-white px-7 py-3 rounded-xl font-semibold"
              >
                Choose Recipe
              </button>

            </div>

          ) : missingIngredients.length === 0 ? (

            /* No Missing Ingredients */
            <div className="text-center py-10">

              <div className="text-6xl mb-5">
                🎉
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                You Have Everything!
              </h2>

              <p className="text-gray-500 mb-6">
                You already have all the ingredients needed for this recipe.
              </p>

              <button
                onClick={() =>
                  navigate("/recipe-details", {
                    state: { recipe },
                  })
                }
                className="bg-green-600 hover:bg-green-700 text-white px-7 py-3 rounded-xl font-semibold"
              >
                Back to Recipe
              </button>

            </div>

          ) : (

            /* Shopping List */
            <div>

              {/* Progress */}
              <div className="mb-8">

                <div className="flex items-center justify-between mb-2">

                  <h2 className="text-2xl font-bold text-gray-900">
                    You Need 🛍️
                  </h2>

                  <span className="text-green-600 font-semibold">
                    {boughtCount} / {totalCount} bought
                  </span>

                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-3">

                  <div
                    className="bg-green-600 h-3 rounded-full transition-all duration-300"
                    style={{
                      width: `${(boughtCount / totalCount) * 100}%`,
                    }}
                  />

                </div>

              </div>

              {/* Ingredients */}
              <div className="space-y-3">

                {missingIngredients.map(
                  (ingredient, index) => {

                    const isBought =
                      boughtIngredients.includes(ingredient);

                    return (
                      <label
                        key={index}
                        className={`flex items-center gap-4 border rounded-xl px-5 py-4 cursor-pointer transition ${
                          isBought
                            ? "bg-green-50 border-green-300"
                            : "bg-gray-50 border-gray-200 hover:bg-green-50"
                        }`}
                      >

                        {/* Checkbox */}
                        <input
                          type="checkbox"
                          checked={isBought}
                          onChange={() =>
                            toggleBought(ingredient)
                          }
                          className="w-5 h-5 accent-green-600"
                        />

                        {/* Ingredient */}
                        <span
                          className={`font-medium flex-1 ${
                            isBought
                              ? "text-green-700 line-through"
                              : "text-gray-700"
                          }`}
                        >
                          {ingredient}
                        </span>

                        {/* Status */}
                        {isBought && (
                          <span className="text-green-600 font-semibold">
                            ✓ Bought
                          </span>
                        )}

                      </label>
                    );
                  }
                )}

              </div>

              {/* Mark All Button */}
              {!allBought && (
                <button
                  onClick={markAllAsBought}
                  className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
                >
                  ✓ Mark All as Bought
                </button>
              )}

              {/* Complete Message */}
              {allBought && (
                <div className="mt-8 bg-green-50 border border-green-200 rounded-2xl p-6 text-center">

                  <div className="text-5xl mb-3">
                    🎉
                  </div>

                  <h3 className="text-2xl font-bold text-green-700 mb-2">
                    Shopping Complete!
                  </h3>

                  <p className="text-gray-600 mb-5">
                    You have everything you need for this recipe.
                  </p>

                  <button
                    onClick={() =>
                      navigate("/recipe-details", {
                        state: { recipe },
                      })
                    }
                    className="bg-green-600 hover:bg-green-700 text-white px-7 py-3 rounded-xl font-semibold"
                  >
                    ← Back to Recipe
                  </button>

                </div>
              )}

            </div>

          )}

        </div>
      </div>
    </section>
  );
};

export default ShoppingList;