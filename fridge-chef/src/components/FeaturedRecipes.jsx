const recipes = [
  {
    id: 1,
    title: "Creamy Chicken Pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500",
    time: "25 min",
    level: "Easy",
  },
  {
    id: 2,
    title: "Chicken Fried Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500",
    time: "20 min",
    level: "Easy",
  },
  {
    id: 3,
    title: "Cheesy Omelette",
    image:
      "https://images.unsplash.com/photo-1510693206972-df098062cb71?w=500",
    time: "15 min",
    level: "Easy",
  },
  {
    id: 4,
    title: "Tomato Chicken Curry",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    level: "Medium",
  },
];

const FeaturedRecipes = () => {
  return (
    <section className="py-20 bg-[#f8faf7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold">Featured Recipes</h2>

          <button className="text-green-600 font-semibold">
            View All →
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recipes.map((recipe) => (
            <div
              key={recipe.id}
              className="bg-white rounded-3xl overflow-hidden shadow hover:shadow-xl duration-300"
            >
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-5">
                <h3 className="font-bold text-lg">{recipe.title}</h3>

                <p className="text-gray-500 mt-2">
                  ⏱ {recipe.time}
                </p>

                <p className="text-gray-500">
                  ⭐ {recipe.level}
                </p>

                <button className="mt-4 w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700">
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