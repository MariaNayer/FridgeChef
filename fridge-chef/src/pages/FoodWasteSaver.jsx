import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Recycle,
  Clock,
  AlertTriangle,
  CheckCircle,
  ChefHat,
  Refrigerator,
  ArrowLeft,
  ShoppingBasket,
} from "lucide-react";

const FoodWasteSaver = () => {
  const navigate = useNavigate();

  const [ingredients, setIngredients] = useState([]);

  // Load ingredients from My Fridge
  useEffect(() => {
    const savedIngredients = localStorage.getItem(
      "selectedIngredients"
    );

    if (savedIngredients) {
      try {
        const items = JSON.parse(savedIngredients);

        const itemsWithDates = items.map((item) => ({
          ...item,
          addedDate:
            item.addedDate || new Date().toISOString(),
        }));

        setIngredients(itemsWithDates);
      } catch (error) {
        setIngredients([]);
      }
    }
  }, []);

  // Calculate how many days the ingredient has been stored
  const getDaysOld = (date) => {
    const addedDate = new Date(date);
    const today = new Date();

    const difference =
      today.getTime() - addedDate.getTime();

    return Math.floor(
      difference / (1000 * 60 * 60 * 24)
    );
  };

  // Get ingredient status
  const getStatus = (item) => {
    const days = getDaysOld(item.addedDate);

    if (days >= 3) {
      return {
        label: "Use Today",
        color: "red",
        icon: <AlertTriangle size={18} />,
      };
    }

    if (days >= 1) {
      return {
        label: "Use Soon",
        color: "yellow",
        icon: <Clock size={18} />,
      };
    }

    return {
      label: "Fresh",
      color: "green",
      icon: <CheckCircle size={18} />,
    };
  };

  // Sort: oldest ingredients first
  const sortedIngredients = [...ingredients].sort(
    (a, b) =>
      new Date(a.addedDate) -
      new Date(b.addedDate)
  );

  const urgentIngredients = sortedIngredients.filter(
    (item) => getDaysOld(item.addedDate) >= 3
  );

  const useSoonIngredients = sortedIngredients.filter(
    (item) => {
      const days = getDaysOld(item.addedDate);
      return days >= 1 && days < 3;
    }
  );

  const freshIngredients = sortedIngredients.filter(
    (item) => getDaysOld(item.addedDate) < 1
  );

  return (
    <section className="min-h-screen bg-[#F8FAF5] py-12">

      <div className="max-w-6xl mx-auto px-6">

        {/* ================= BACK ================= */}

        <button
          onClick={() => navigate("/my-fridge")}
          className="flex items-center gap-2 text-green-700 font-semibold hover:text-green-800 mb-8 transition"
        >
          <ArrowLeft size={20} />
          Back to My Fridge
        </button>

        {/* ================= HEADER ================= */}

        <div className="text-center mb-10">

          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-green-100 text-green-600 mb-4">
            <Recycle
              size={42}
              strokeWidth={1.8}
            />
          </div>

          <p className="text-green-600 font-semibold text-lg mb-2">
            FridgeChef
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Food Waste Saver ♻️
          </h1>

          <p className="text-gray-500 text-lg mt-3 max-w-2xl mx-auto">
            Use your ingredients before they go to waste
            and discover delicious ways to save your food.
          </p>

        </div>

        {/* ================= STATS ================= */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">

          {/* Use Today */}

          <div className="bg-white rounded-2xl border border-red-100 p-6 shadow-sm">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
                <AlertTriangle size={25} />
              </div>

              <div>
                <p className="text-gray-500 text-sm">
                  Use Today
                </p>

                <h2 className="text-3xl font-bold text-gray-900">
                  {urgentIngredients.length}
                </h2>
              </div>

            </div>

          </div>

          {/* Use Soon */}

          <div className="bg-white rounded-2xl border border-yellow-100 p-6 shadow-sm">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-yellow-50 text-yellow-600 flex items-center justify-center">
                <Clock size={25} />
              </div>

              <div>
                <p className="text-gray-500 text-sm">
                  Use Soon
                </p>

                <h2 className="text-3xl font-bold text-gray-900">
                  {useSoonIngredients.length}
                </h2>
              </div>

            </div>

          </div>

          {/* Fresh */}

          <div className="bg-white rounded-2xl border border-green-100 p-6 shadow-sm">

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                <CheckCircle size={25} />
              </div>

              <div>
                <p className="text-gray-500 text-sm">
                  Fresh
                </p>

                <h2 className="text-3xl font-bold text-gray-900">
                  {freshIngredients.length}
                </h2>
              </div>

            </div>

          </div>

        </div>

        {/* ================= EMPTY ================= */}

        {ingredients.length === 0 ? (

          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center">

            <div className="w-20 h-20 mx-auto mb-5 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center">
              <ShoppingBasket size={40} />
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Your fridge is empty
            </h2>

            <p className="text-gray-500 mb-7">
              Add ingredients to start saving food and
              reducing waste.
            </p>

            <button
              onClick={() => navigate("/ingredients")}
              className="bg-green-600 hover:bg-green-700 text-white px-7 py-3 rounded-xl font-semibold transition"
            >
              Add Ingredients
            </button>

          </div>

        ) : (

          <>

            {/* ================= USE TODAY ================= */}

            {urgentIngredients.length > 0 && (

              <div className="mb-8">

                <div className="flex items-center gap-3 mb-5">

                  <div className="w-10 h-10 rounded-xl bg-red-100 text-red-500 flex items-center justify-center">
                    <AlertTriangle size={22} />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Use Today
                    </h2>

                    <p className="text-gray-500 text-sm">
                      These ingredients have been in your fridge
                      for a while.
                    </p>
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

                  {urgentIngredients.map((item) => {

                    const status = getStatus(item);

                    return (
                      <div
                        key={item.name}
                        className="bg-white rounded-2xl border border-red-100 p-5 shadow-sm hover:shadow-md transition"
                      >

                        <div className="flex items-start justify-between">

                          <div className="text-5xl">
                            {item.icon}
                          </div>

                          <span className="flex items-center gap-1 bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-semibold">
                            {status.icon}
                            {status.label}
                          </span>

                        </div>

                        <h3 className="font-bold text-gray-900 text-lg mt-4">
                          {item.name}
                        </h3>

                        <p className="text-gray-500 text-sm mt-1">
                          Stored for{" "}
                          {getDaysOld(item.addedDate)} day
                          {getDaysOld(item.addedDate) !== 1
                            ? "s"
                            : ""}
                        </p>

                      </div>
                    );
                  })}

                </div>

              </div>

            )}

            {/* ================= USE SOON ================= */}

            {useSoonIngredients.length > 0 && (

              <div className="mb-8">

                <div className="flex items-center gap-3 mb-5">

                  <div className="w-10 h-10 rounded-xl bg-yellow-100 text-yellow-600 flex items-center justify-center">
                    <Clock size={22} />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Use Soon
                    </h2>

                    <p className="text-gray-500 text-sm">
                      Consider using these ingredients soon.
                    </p>
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

                  {useSoonIngredients.map((item) => (

                    <div
                      key={item.name}
                      className="bg-white rounded-2xl border border-yellow-100 p-5 shadow-sm hover:shadow-md transition"
                    >

                      <div className="flex items-start justify-between">

                        <div className="text-5xl">
                          {item.icon}
                        </div>

                        <span className="flex items-center gap-1 bg-yellow-50 text-yellow-600 px-3 py-1 rounded-full text-xs font-semibold">
                          <Clock size={15} />
                          Use Soon
                        </span>

                      </div>

                      <h3 className="font-bold text-gray-900 text-lg mt-4">
                        {item.name}
                      </h3>

                      <p className="text-gray-500 text-sm mt-1">
                        Stored for{" "}
                        {getDaysOld(item.addedDate)} day
                        {getDaysOld(item.addedDate) !== 1
                          ? "s"
                          : ""}
                      </p>

                    </div>

                  ))}

                </div>

              </div>

            )}

            {/* ================= FRESH ================= */}

            {freshIngredients.length > 0 && (

              <div className="mb-10">

                <div className="flex items-center gap-3 mb-5">

                  <div className="w-10 h-10 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                    <CheckCircle size={22} />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Fresh Ingredients
                    </h2>

                    <p className="text-gray-500 text-sm">
                      These ingredients were recently added.
                    </p>
                  </div>

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">

                  {freshIngredients.map((item) => (

                    <div
                      key={item.name}
                      className="bg-white rounded-2xl border border-green-100 p-5 shadow-sm"
                    >

                      <div className="text-5xl text-center mb-3">
                        {item.icon}
                      </div>

                      <h3 className="font-bold text-gray-900 text-center">
                        {item.name}
                      </h3>

                      <p className="text-green-600 text-xs text-center mt-2 font-medium">
                        Fresh ✓
                      </p>

                    </div>

                  ))}

                </div>

              </div>

            )}

            {/* ================= COOK SOMETHING ================= */}

            <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-3xl p-8 md:p-10 text-white shadow-lg">

              <div className="flex flex-col md:flex-row items-center justify-between gap-6">

                <div className="flex items-center gap-5">

                  <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                    <ChefHat size={32} />
                  </div>

                  <div>

                    <h2 className="text-2xl font-bold">
                      Don't let your food go to waste!
                    </h2>

                    <p className="text-green-100 mt-2">
                      Turn your ingredients into something delicious.
                    </p>

                  </div>

                </div>

                <button
                  onClick={() => navigate("/recipes")}
                  className="bg-white text-green-700 hover:bg-green-50 px-7 py-3 rounded-xl font-bold transition whitespace-nowrap"
                >
                  Find a Recipe →
                </button>

              </div>

            </div>

          </>

        )}

      </div>

    </section>
  );
};

export default FoodWasteSaver;