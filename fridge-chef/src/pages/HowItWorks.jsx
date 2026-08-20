import { useNavigate } from "react-router-dom";

const HowItWorks = () => {
  const navigate = useNavigate();

  const steps = [
    {
      number: "01",
      icon: "🥕",
      title: "Choose your ingredients",
      description:
        "Select the ingredients you already have in your fridge.",
    },
    {
      number: "02",
      icon: "🍳",
      title: "Find your recipe",
      description:
        "FridgeChef will find delicious recipes that match your ingredients.",
    },
    {
      number: "03",
      icon: "👩‍🍳",
      title: "Start cooking",
      description:
        "Follow the recipe step by step and enjoy your homemade meal.",
    },
  ];

  return (
    <section className="min-h-screen bg-[#F8F9F4] py-16">
      <div className="max-w-6xl mx-auto px-6">

        {/* Back */}
        <button
          onClick={() => navigate("/")}
          className="text-green-600 font-semibold hover:text-green-700 mb-10"
        >
          ← Back to Home
        </button>

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">

          <p className="text-green-600 font-semibold mb-3">
            FridgeChef
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            How it works 🍳
          </h1>

          <p className="text-gray-500 text-lg mt-5 leading-8">
            Turn the ingredients you already have into delicious meals
            with just a few simple steps.
          </p>

        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-7">

          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >

              <div className="flex items-center justify-between mb-7">

                <span className="text-sm font-bold text-green-600">
                  STEP {step.number}
                </span>

                <div className="w-14 h-14 rounded-2xl bg-green-50 flex items-center justify-center text-3xl">
                  {step.icon}
                </div>

              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-3">
                {step.title}
              </h2>

              <p className="text-gray-500 leading-7">
                {step.description}
              </p>

            </div>
          ))}

        </div>

        {/* CTA */}
        <div className="mt-14 bg-green-600 rounded-3xl p-8 md:p-12 text-center text-white">

          <div className="text-4xl mb-4">
            👩‍🍳
          </div>

          <h2 className="text-3xl font-bold mb-3">
            Ready to cook?
          </h2>

          <p className="text-green-50 mb-7">
            Pick your ingredients and discover your next favorite meal.
          </p>

          <button
            onClick={() => navigate("/ingredients")}
            className="bg-white text-green-700 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition"
          >
            Find a Recipe →
          </button>

        </div>

      </div>
    </section>
  );
};

export default HowItWorks;