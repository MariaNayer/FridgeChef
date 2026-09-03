import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Saved = () => {
  const navigate = useNavigate();
  const [savedRecipes, setSavedRecipes] = useState([]);

  useEffect(() => {
    const recipes = JSON.parse(
      localStorage.getItem("savedRecipes") || "[]"
    );

    setSavedRecipes(recipes);
  }, []);

  const removeSaved = (recipeId) => {
    const updatedRecipes = savedRecipes.filter(
      (recipe) => recipe.id !== recipeId
    );

    setSavedRecipes(updatedRecipes);

    localStorage.setItem(
      "savedRecipes",
      JSON.stringify(updatedRecipes)
    );
  };

  return (
    <section className="min-h-screen bg-[#F8FAF5] py-12">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-10">
          <p className="text-green-600 font-semibold text-lg mb-2">
            FridgeChef
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Saved Recipes 
          </h1>

          <p className="text-gray-500 text-lg">
            Your favorite recipes in one place.
          </p>
        </div>

        {savedRecipes.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
            <div className="text-5xl mb-4"></div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              No saved recipes yet
            </h2>

            <p className="text-gray-500 mb-6">
              Save your favorite recipes and find them here.
            </p>

            <button
              onClick={() => navigate("/recipes")}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Explore Recipes →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

            {savedRecipes.map((recipe) => (
              <div
                key={recipe.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >

                <div className="h-56 overflow-hidden relative">
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-full object-cover"
                  />

                  <button
                    onClick={() => removeSaved(recipe.id)}
                    className="absolute top-4 right-4 w-11 h-11 rounded-full bg-green-600 text-white flex items-center justify-center shadow-md hover:bg-red-500 transition"
                    title="Remove from saved"
                  >
                    ♥
                  </button>
                </div>

                <div className="p-5">

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {recipe.name}
                  </h3>

                  <p className="text-gray-500 text-sm mb-4">
                    {recipe.ingredients?.join(", ")}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-5">
                    <span>⏱️ {recipe.time}</span>
                    <span>👨‍🍳 {recipe.difficulty}</span>
                  </div>

                  <button
                    onClick={() =>
                      navigate("/recipe-details", {
                        state: { recipe },
                      })
                    }
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
                  >
                    View Recipe →
                  </button>

                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </section>
  );
};

export default Saved;