import { useLocation, useNavigate } from "react-router-dom";

const RecipeDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get selected recipe from Recipes page
  const selectedRecipe = location.state?.recipe;

  // If no recipe was selected
  if (!selectedRecipe) {
    return (
      <section className="min-h-screen bg-[#F8FAF5] flex items-center justify-center">
        <div className="text-center">

          <div className="text-5xl mb-4">
            😔
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Recipe not found
          </h1>

          <p className="text-gray-500 mb-6">
            Please choose a recipe first.
          </p>

          <button
            onClick={() => navigate("/recipes")}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold"
          >
            Back to Recipes
          </button>

        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#F8FAF5] py-12">

      <div className="max-w-5xl mx-auto px-6">

        {/* Back Button */}
        <button
          onClick={() => navigate("/recipes")}
          className="mb-8 text-green-700 font-semibold hover:text-green-800"
        >
          ← Back to Recipes
        </button>

        {/* Recipe Card */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

          {/* Image */}
          <div className="h-80">
            <img
              src={selectedRecipe.image}
              alt={selectedRecipe.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content */}
          <div className="p-8">

            {/* Brand */}
            <p className="text-green-600 font-semibold mb-2">
              FridgeChef
            </p>

            {/* Recipe Name */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {selectedRecipe.name} 🍳
            </h1>

            {/* Recipe Info */}
            <div className="flex flex-wrap gap-4 mb-8">

              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">
                ⏱️ {selectedRecipe.time}
              </span>

              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">
                👨‍🍳 {selectedRecipe.difficulty}
              </span>

            </div>

            {/* Ingredients */}
            <div className="mb-10">

              <h2 className="text-2xl font-bold text-gray-900 mb-5">
                Ingredients 🛒
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

                {selectedRecipe.ingredients.map(
                  (ingredient, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-700"
                    >
                      ✓ {ingredient}
                    </div>
                  )
                )}

              </div>

            </div>

            {/* Instructions */}
            <div className="mb-10">

              <h2 className="text-2xl font-bold text-gray-900 mb-5">
                Instructions 👩‍🍳
              </h2>

              <div className="space-y-5">

                {selectedRecipe.instructions.map(
                  (instruction, index) => (

                    <div
                      key={index}
                      className="flex gap-4"
                    >

                      <span className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">
                        {index + 1}
                      </span>

                      <p className="text-gray-600 pt-1">
                        {instruction}
                      </p>

                    </div>

                  )
                )}

              </div>

            </div>

            {/* Shopping List */}
            <div className="border-t pt-8 mb-8">

              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Missing Ingredients? 🛒
              </h2>

              <p className="text-gray-500 mb-5">
                Check which ingredients you need to buy for this recipe.
              </p>

              <button
                onClick={() =>
                  navigate("/shopping-list", {
                    state: { recipe: selectedRecipe },
                  })
                }
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
              >
                Go to Shopping List →
              </button>

            </div>

            {/* Start Cooking */}
            <div className="border-t pt-8">

              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Ready to Cook? 👩‍🍳
              </h2>

              <p className="text-gray-500 mb-5">
                Follow the recipe step by step with Cooking Mode.
              </p>

              <button
                onClick={() =>
                  navigate("/cooking-mode", {
                    state: { recipe: selectedRecipe },
                  })
                }
                className="w-full bg-gray-900 hover:bg-gray-800 text-white py-4 rounded-xl font-semibold text-lg transition"
              >
                👩‍🍳 Start Cooking
              </button>

            </div>

          </div>
        </div>

      </div>

    </section>
  );
};

export default RecipeDetails;