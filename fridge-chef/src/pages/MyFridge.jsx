import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Trash2,
  Plus,
  ChefHat,
  Refrigerator,
  Snowflake,
  Recycle,
  ArrowRight,
} from "lucide-react";

const MyFridge = () => {
  const navigate = useNavigate();

  const [fridgeItems, setFridgeItems] = useState([]);

  // Get ingredients from localStorage
  useEffect(() => {
    const savedIngredients = localStorage.getItem(
      "selectedIngredients"
    );

    if (savedIngredients) {
      try {
        const items = JSON.parse(savedIngredients);

        // Add date to old ingredients if they don't have one
        const updatedItems = items.map((item) => ({
          ...item,
          addedDate: item.addedDate || new Date().toISOString(),
        }));

        setFridgeItems(updatedItems);

        localStorage.setItem(
          "selectedIngredients",
          JSON.stringify(updatedItems)
        );
      } catch (error) {
        setFridgeItems([]);
      }
    }
  }, []);

  // Remove ingredient
  const removeIngredient = (name) => {
    const updatedItems = fridgeItems.filter(
      (item) => item.name !== name
    );

    setFridgeItems(updatedItems);

    localStorage.setItem(
      "selectedIngredients",
      JSON.stringify(updatedItems)
    );
  };

  // Add more ingredients
  const handleAddMore = () => {
    navigate("/ingredients");
  };

  // Find recipes
  const handleFindRecipes = () => {
    if (fridgeItems.length === 0) return;

    localStorage.setItem(
      "selectedIngredients",
      JSON.stringify(fridgeItems)
    );

    navigate("/recipes");
  };

  // Food Waste Saver
  const handleFoodWasteSaver = () => {
    navigate("/food-waste-saver");
  };

  return (
    <section className="min-h-screen bg-[#F8FAF5] py-12">

      <div className="max-w-6xl mx-auto px-6">

        {/* ================= HEADER ================= */}

        <div className="text-center mb-10">

          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-green-100 text-green-600 mb-4">
            <Refrigerator size={42} strokeWidth={1.8} />
          </div>

          <p className="text-green-600 font-semibold text-lg mb-2">
            FridgeChef
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            My Fridge 🧊
          </h1>

          <p className="text-gray-500 text-lg mt-3">
            Everything you have in your fridge, all in one place.
          </p>

        </div>

        {/* ================= EMPTY FRIDGE ================= */}

        {fridgeItems.length === 0 ? (

          <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center">

            <div className="relative w-32 h-40 mx-auto mb-7">

              {/* Mini Fridge */}
              <div className="absolute inset-0 bg-gray-200 rounded-2xl border-4 border-gray-300 shadow-md">

                <div className="absolute top-3 left-3 right-3 h-14 bg-white rounded-lg border border-gray-200">
                </div>

                <div className="absolute top-5 right-3 w-1 h-8 bg-gray-400 rounded-full">
                </div>

                <div className="absolute bottom-3 left-3 right-3 h-16 bg-white rounded-lg border border-gray-200">
                </div>

                <div className="absolute bottom-8 right-3 w-1 h-8 bg-gray-400 rounded-full">
                </div>

              </div>

              <Snowflake
                className="absolute top-6 left-8 text-blue-300"
                size={22}
              />

            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Your fridge is empty
            </h2>

            <p className="text-gray-500 mb-7">
              Add some ingredients and let's find something
              delicious to cook!
            </p>

            <button
              onClick={handleAddMore}
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-7 py-3 rounded-xl font-semibold transition"
            >
              <Plus size={20} />
              Add Ingredients
            </button>

          </div>

        ) : (

          <>

            {/* ================= FRIDGE ================= */}

            <div className="relative max-w-5xl mx-auto">

              {/* Fridge Shadow */}
              <div className="absolute -bottom-4 left-8 right-8 h-8 bg-gray-300/50 blur-xl rounded-full">
              </div>

              {/* Main Fridge */}
              <div className="relative bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300 rounded-[2.5rem] p-4 md:p-6 shadow-2xl border border-gray-300">

                {/* Top Freezer */}
                <div className="bg-gradient-to-b from-gray-50 to-gray-100 rounded-[1.8rem] shadow-inner border border-gray-300 overflow-hidden">

                  {/* Freezer Header */}
                  <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">

                    <div className="flex items-center gap-4">

                      <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                        <Snowflake size={26} />
                      </div>

                      <div>
                        <h2 className="font-bold text-gray-900">
                          My Refrigerator
                        </h2>

                        <p className="text-sm text-gray-500">
                          {fridgeItems.length} ingredient
                          {fridgeItems.length !== 1 ? "s" : ""} inside
                        </p>
                      </div>

                    </div>

                    {/* Fridge Handle */}
                    <div className="hidden sm:block w-2 h-14 bg-gray-400 rounded-full shadow-inner">
                    </div>

                  </div>

                  {/* ================= FRIDGE INSIDE ================= */}

                  <div className="p-6 md:p-8 bg-gradient-to-b from-gray-100 to-gray-200">

                    {/* Light */}
                    <div className="flex justify-end mb-3">
                      <div className="w-3 h-3 rounded-full bg-yellow-300 shadow-lg shadow-yellow-200">
                      </div>
                    </div>

                    {/* Shelf 1 */}

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">

                      {fridgeItems
                        .slice(
                          0,
                          Math.ceil(fridgeItems.length / 2)
                        )
                        .map((item) => (

                          <div
                            key={item.name}
                            className="relative bg-white rounded-2xl p-5 shadow-md border border-gray-200 group hover:-translate-y-1 transition duration-300"
                          >

                            {/* Remove */}
                            <button
                              onClick={() =>
                                removeIngredient(item.name)
                              }
                              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-red-100"
                              title="Remove"
                            >
                              <Trash2 size={15} />
                            </button>

                            {/* Ingredient */}
                            <div className="text-5xl text-center mb-3">
                              {item.icon}
                            </div>

                            <h3 className="text-center font-semibold text-gray-800">
                              {item.name}
                            </h3>

                            <p className="text-center text-xs text-green-600 mt-2">
                              Available ✓
                            </p>

                          </div>

                        ))}

                    </div>

                    {/* Shelf */}

                    <div className="h-3 bg-gray-400 rounded-full shadow-inner mt-7 mb-7">
                    </div>

                    {/* Shelf 2 */}

                    {fridgeItems.length > 1 && (

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">

                        {fridgeItems
                          .slice(
                            Math.ceil(fridgeItems.length / 2)
                          )
                          .map((item) => (

                            <div
                              key={item.name}
                              className="relative bg-white rounded-2xl p-5 shadow-md border border-gray-200 group hover:-translate-y-1 transition duration-300"
                            >

                              {/* Remove */}
                              <button
                                onClick={() =>
                                  removeIngredient(item.name)
                                }
                                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition hover:bg-red-100"
                                title="Remove"
                              >
                                <Trash2 size={15} />
                              </button>

                              {/* Ingredient */}
                              <div className="text-5xl text-center mb-3">
                                {item.icon}
                              </div>

                              <h3 className="text-center font-semibold text-gray-800">
                                {item.name}
                              </h3>

                              <p className="text-center text-xs text-green-600 mt-2">
                                Available ✓
                              </p>

                            </div>

                          ))}

                      </div>

                    )}

                  </div>

                </div>

                {/* ================= FRIDGE BOTTOM ================= */}

                <div className="h-6 bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 rounded-b-2xl mt-3 shadow-inner">
                </div>

              </div>

            </div>

            {/* ================= ACTIONS ================= */}

            <div className="max-w-5xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">

              {/* Add More */}

              <button
                onClick={handleAddMore}
                className="bg-white border border-gray-200 hover:border-green-500 rounded-2xl p-6 text-left transition shadow-sm hover:shadow-md"
              >

                <div className="flex items-center gap-4">

                  <div className="bg-green-100 text-green-700 w-12 h-12 rounded-xl flex items-center justify-center">
                    <Plus size={24} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      Add More Ingredients
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      Add more items to your fridge
                    </p>
                  </div>

                </div>

              </button>

              {/* Find Recipes */}

              <button
                onClick={handleFindRecipes}
                className="bg-green-600 hover:bg-green-700 text-white rounded-2xl p-6 text-left transition shadow-md hover:shadow-lg"
              >

                <div className="flex items-center gap-4">

                  <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center">
                    <ChefHat size={25} />
                  </div>

                  <div>
                    <h3 className="font-bold text-lg">
                      Find Recipes
                    </h3>

                    <p className="text-green-100 text-sm mt-1">
                      Discover what you can cook
                    </p>
                  </div>

                </div>

              </button>

              {/* Food Waste Saver */}

              <button
                onClick={handleFoodWasteSaver}
                className="bg-white border border-green-200 hover:border-green-500 hover:bg-green-50 rounded-2xl p-6 text-left transition shadow-sm hover:shadow-md"
              >

                <div className="flex items-center gap-4">

                  <div className="bg-green-100 text-green-700 w-12 h-12 rounded-xl flex items-center justify-center">
                    <Recycle size={25} />
                  </div>

                  <div className="flex-1">

                    <h3 className="font-bold text-gray-900 text-lg">
                      Food Waste Saver
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      Use ingredients before they go to waste
                    </p>

                  </div>

                  <ArrowRight
                    size={20}
                    className="text-green-600"
                  />

                </div>

              </button>

            </div>

          </>

        )}

      </div>

    </section>
  );
};

export default MyFridge;