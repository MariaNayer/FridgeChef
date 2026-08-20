const CategoryCard = ({ image, title, recipes }) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg duration-300 cursor-pointer border border-gray-100">

      <img
        src={image}
        alt={title}
        className="w-16 h-16 mx-auto object-cover rounded-full"
      />

      <h3 className="mt-4 text-center text-lg font-semibold text-gray-800">
        {title}
      </h3>

      <p className="text-center text-sm text-gray-500 mt-1">
        {recipes} Recipes
      </p>

    </div>
  );
};

export default CategoryCard;
