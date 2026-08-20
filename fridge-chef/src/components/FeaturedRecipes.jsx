import { useNavigate } from "react-router-dom";

const recipes = [
  {
    id: 1,
    title: "Creamy Chicken Pasta",
    name: "Creamy Chicken Pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500",
    time: "25 min",
    level: "Easy",
    difficulty: "Easy",
    ingredients: ["Chicken", "Pasta", "Milk", "Cheese", "Garlic"],
    instructions: [
      "Cook the pasta according to the package instructions.",
      "Cook the chicken until golden.",
      "Add garlic and milk and let the sauce simmer.",
      "Add cheese and stir until creamy.",
      "Mix the pasta with the sauce and serve hot. 🍝",
    ],
  },

  {
    id: 2,
    title: "Chicken Fried Rice",
    name: "Chicken Fried Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500",
    time: "20 min",
    level: "Easy",
    difficulty: "Easy",
    ingredients: ["Chicken", "Rice", "Egg", "Carrot", "Peas", "Onion"],
    instructions: [
      "Cook the chicken until golden.",
      "Add onion, carrot, and peas.",
      "Add the cooked rice.",
      "Cook the egg and mix everything together.",
      "Serve hot and enjoy. 🍚",
    ],
  },

  {
    id: 3,
    title: "Cheesy Omelette",
    name: "Cheesy Omelette",
    image:
      "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=500",
    time: "15 min",
    level: "Easy",
    difficulty: "Easy",
    ingredients: ["Egg", "Cheese", "Tomato", "Bell Pepper"],
    instructions: [
      "Beat the eggs in a bowl.",
      "Chop the vegetables.",
      "Cook the vegetables in a pan.",
      "Pour the eggs over the vegetables.",
      "Add cheese and cook until fully set. 🍳",
    ],
  },

  {
    id: 4,
    title: "Tomato Chicken Curry",
    name: "Tomato Chicken Curry",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    level: "Medium",
    difficulty: "Medium",
    ingredients: ["Chicken", "Tomato", "Onion", "Garlic"],
    instructions: [
      "Cut the chicken into pieces.",
      "Cook the chicken until golden.",
      "Add onion and garlic.",
      "Add tomato and cook until soft.",
      "Let everything simmer and serve hot. 🍛",
    ],
  },
];

const FeaturedRecipes = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-[#f8faf7]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold">
            Featured Recipes
          </h2>

          {/* View All */}
          <button
            onClick={() => navigate("/recipes")}
            className="text-green-600 font-semibold hover:text-green-700 transition"
          >
            View All →
          </button>
        </div>

        {/* Recipes */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl duration-300"
            >

              {/* Image */}
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-52 object-cover"
              />

              {/* Content */}
              <div className="p-5">

                <h3 className="font-bold text-lg">
                  {recipe.title}
                </h3>

                <p className="text-gray-500 mt-2">
                  ⏱ {recipe.time}
                </p>

                <p className="text-gray-500">
                  ⭐ {recipe.level}
                </p>

                {/* View Recipe */}
                <button
                  onClick={() =>
                    navigate("/recipe-details", {
                      state: {
                        recipe: recipe,
                      },
                    })
                  }
                  className="mt-4 w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition"
                >
                  View Recipe
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default FeaturedRecipes;