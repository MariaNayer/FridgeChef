import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const CookingMode = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const recipe = location.state?.recipe;
  const steps = recipe?.instructions || [];

  const [currentStep, setCurrentStep] = useState(0);
  const [finished, setFinished] = useState(false);

  const stepIcons = ["🥕", "🔪", "🍳", "🥣", "🔥", "🍽️"];

  const chefTips = [
    "Prepare all your ingredients before you start cooking.",
    "Take your time and cook the ingredients evenly.",
    "Keep an eye on the heat so nothing burns.",
    "Mix everything gently to combine all the flavors.",
    "Taste your food before serving and adjust the seasoning.",
    "Serve your meal while it's fresh and hot!",
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setFinished(true);
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress =
    steps.length > 0
      ? ((currentStep + 1) / steps.length) * 100
      : 0;

  // No recipe
  if (!recipe) {
    return (
      <section className="min-h-screen bg-[#F8FAF5] flex items-center justify-center px-6">
        <div className="text-center">

          <div className="text-7xl mb-6 animate-bounce">
            👩‍🍳
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            No Recipe Selected
          </h1>

          <p className="text-gray-500 mb-6">
            Please choose a recipe first.
          </p>

          <button
            onClick={() => navigate("/recipes")}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold"
          >
            Choose Recipe
          </button>

        </div>
      </section>
    );
  }

  // No instructions
  if (steps.length === 0) {
    return (
      <section className="min-h-screen bg-[#F8FAF5] flex items-center justify-center px-6">
        <div className="text-center">

          <div className="text-7xl mb-6">
            🍳
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            No Cooking Steps
          </h1>

          <p className="text-gray-500 mb-6">
            This recipe doesn't have cooking instructions yet.
          </p>

          <button
            onClick={() =>
              navigate("/recipe-details", {
                state: { recipe },
              })
            }
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold"
          >
            Back to Recipe
          </button>

        </div>
      </section>
    );
  }

  // Finished screen
  if (finished) {
    return (
      <section className="min-h-screen bg-[#F8FAF5] py-12 px-6">

        <div className="max-w-4xl mx-auto">

          <div className="bg-white rounded-3xl shadow-lg p-10 md:p-16 text-center">

            <div className="flex justify-center gap-5 text-4xl mb-6">
              <span className="animate-bounce">🍅</span>
              <span className="animate-pulse">✨</span>
              <span className="animate-bounce">🍳</span>
              <span className="animate-pulse">✨</span>
              <span className="animate-bounce">🥕</span>
            </div>

            <div className="text-8xl mb-6 animate-bounce">
              🎉
            </div>

            <p className="text-green-600 font-bold text-lg mb-3">
              AMAZING JOB, CHEF!
            </p>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              You Did It! 👩‍🍳
            </h1>

            <p className="text-2xl font-semibold text-gray-700 mb-3">
              {recipe.name} 🍽️
            </p>

            <p className="text-gray-500 text-lg max-w-xl mx-auto mb-8">
              You successfully completed all the cooking steps.
              Your delicious meal is ready to enjoy!
            </p>

            {/* Completed Info */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">

              <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-medium">
                ✓ {steps.length} Steps Completed
              </span>

              <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-medium">
                🍳 Cooking Complete
              </span>

              <span className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-medium">
                👩‍🍳 Great Job!
              </span>

            </div>

            {/* Meal Image */}
            <div className="max-w-md mx-auto mb-8 rounded-3xl overflow-hidden shadow-md">

              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-64 object-cover"
              />

            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">

              <button
                onClick={() =>
                  navigate("/recipe-details", {
                    state: { recipe },
                  })
                }
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold transition"
              >
                ← Back to Recipe
              </button>

              <button
                onClick={() => {
                  setCurrentStep(0);
                  setFinished(false);
                }}
                className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-8 py-3 rounded-xl font-semibold transition"
              >
                🔄 Cook Again
              </button>

            </div>

          </div>

        </div>

      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#F8FAF5] py-8 overflow-hidden">

      <div className="max-w-6xl mx-auto px-6">

        {/* Back Button */}
        <button
          onClick={() =>
            navigate("/recipe-details", {
              state: { recipe },
            })
          }
          className="mb-6 text-green-700 font-semibold hover:text-green-800"
        >
          ← Back to Recipe
        </button>

        {/* Kitchen Header */}
        <div className="relative bg-white rounded-3xl shadow-sm overflow-hidden mb-8">

          <div className="absolute top-5 left-8 text-4xl animate-bounce">
            🍅
          </div>

          <div className="absolute top-8 right-10 text-4xl animate-pulse">
            🧄
          </div>

          <div className="absolute bottom-5 left-20 text-3xl animate-pulse">
            🥕
          </div>

          <div className="absolute bottom-5 right-24 text-3xl animate-bounce">
            🧅
          </div>

          <div className="relative text-center py-10 px-6">

            <div className="text-6xl mb-3 animate-bounce">
              👩‍🍳
            </div>

            <p className="text-green-600 font-semibold text-lg mb-2">
              FridgeChef Kitchen
            </p>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
              Cooking Mode 🍳
            </h1>

            <p className="text-gray-500">
              Follow the steps and cook like a chef!
            </p>

          </div>

        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">

          {/* Recipe Card */}
          <div className="bg-white rounded-3xl shadow-sm p-6">

            <div className="rounded-2xl overflow-hidden mb-5">

              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-52 object-cover"
              />

            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {recipe.name}
            </h2>

            <div className="flex flex-wrap gap-2 mb-6">

              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                ⏱️ {recipe.time}
              </span>

              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                👨‍🍳 {recipe.difficulty}
              </span>

            </div>

            <h3 className="font-bold text-gray-900 mb-3">
              Ingredients 🛒
            </h3>

            <div className="space-y-2">

              {recipe.ingredients.map(
                (ingredient, index) => (

                  <div
                    key={index}
                    className="flex items-center gap-2 text-gray-600 text-sm"
                  >

                    <span className="text-green-600">
                      ✓
                    </span>

                    {ingredient}

                  </div>

                )
              )}

            </div>

          </div>

          {/* Cooking Area */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm p-7 md:p-10">

            {/* Step Header */}
            <div className="flex items-center justify-between mb-5">

              <div>

                <p className="text-green-600 font-semibold">
                  COOKING STEP
                </p>

                <h2 className="text-2xl font-bold text-gray-900">
                  Step {currentStep + 1}
                  <span className="text-gray-400 text-lg">
                    {" "}
                    of {steps.length}
                  </span>
                </h2>

              </div>

              <div className="text-5xl animate-bounce">
                {stepIcons[currentStep % stepIcons.length]}
              </div>

            </div>

            {/* Progress */}
            <div className="mb-8">

              <div className="flex justify-between text-sm mb-2">

                <span className="text-gray-500">
                  Cooking Progress
                </span>

                <span className="font-semibold text-green-600">
                  {currentStep + 1} / {steps.length}
                </span>

              </div>

              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">

                <div
                  className="bg-green-600 h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${progress}%`,
                  }}
                />

              </div>

            </div>

            {/* Step Indicators */}
            <div className="flex items-center justify-center gap-2 mb-8 flex-wrap">

              {steps.map((_, index) => (

                <div
                  key={index}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === currentStep
                      ? "w-10 bg-green-600"
                      : index < currentStep
                      ? "w-3 bg-green-400"
                      : "w-3 bg-gray-200"
                  }`}
                />

              ))}

            </div>

            {/* Current Step */}
            <div className="bg-[#F8FAF5] rounded-3xl p-8 md:p-12 text-center mb-7">

              <div className="text-7xl mb-6 animate-bounce">
                {stepIcons[currentStep % stepIcons.length]}
              </div>

              <p className="text-green-600 font-semibold mb-3">
                STEP {currentStep + 1}
              </p>

              <p className="text-xl md:text-2xl text-gray-700 font-medium leading-9 max-w-2xl mx-auto">
                {steps[currentStep]}
              </p>

            </div>

            {/* Chef Tip */}
            <div className="bg-green-50 border border-green-100 rounded-2xl p-5 mb-7">

              <div className="flex gap-3">

                <div className="text-2xl">
                  💡
                </div>

                <div>

                  <h3 className="font-bold text-green-800 mb-1">
                    Chef Tip
                  </h3>

                  <p className="text-green-700 text-sm leading-6">
                    {chefTips[
                      currentStep % chefTips.length
                    ]}
                  </p>

                </div>

              </div>

            </div>

            {/* Navigation */}
            <div className="flex gap-4">

              <button
                onClick={previousStep}
                disabled={currentStep === 0}
                className="flex-1 border border-gray-300 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-50 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                ← Previous
              </button>

              <button
                onClick={nextStep}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-semibold transition"
              >
                {currentStep === steps.length - 1
                  ? "🎉 Finish Cooking"
                  : "Next Step →"}
              </button>

            </div>

          </div>

        </div>

        {/* Bottom Decoration */}
        <div className="mt-8 bg-white rounded-3xl shadow-sm p-6">

          <div className="flex justify-center items-center gap-6 md:gap-10 text-3xl">

            <span>🥕</span>

            <span>🍅</span>

            <span className="text-5xl animate-bounce">
              🍳
            </span>

            <span>🧄</span>

            <span>🧅</span>

          </div>

          <p className="text-center text-gray-400 mt-4 text-sm">
            Fresh ingredients • Good food • Happy cooking ❤️
          </p>

        </div>

      </div>

    </section>
  );
};

export default CookingMode;