import CategoryCard from "./CategoryCard";

const categories = [
  {
    title: "Breakfast",
    recipes: 32,
    image:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=300",
  },
  {
    title: "Lunch",
    recipes: 55,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300",
  },
  {
    title: "Dinner",
    recipes: 68,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=300",
  },
  {
    title: "Snacks",
    recipes: 42,
    image:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=300",
  },
    {
  title: "Desserts",
  count: 20,
  image:
    "https://commons.wikimedia.org/wiki/Special:Redirect/file/Colorful_Cake_(Unsplash).jpg"
  },
  {
    title: "Salads",
    recipes: 31,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300",
  },
];

const Categories = () => {
  return (
    <section className="bg-[#F8F9F4] py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center mb-10">

          <h2 className="text-3xl font-bold">
            Popular Categories
          </h2>
{/* 
          <button className="text-green-600 font-semibold">
            View All →
          </button> */}

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

          {categories.map((category, index) => (
            <CategoryCard
              key={index}
              image={category.image}
              title={category.title}
              recipes={category.recipes}
            />
          ))}

        </div>

      </div>

    </section>
  );
};

export default Categories;