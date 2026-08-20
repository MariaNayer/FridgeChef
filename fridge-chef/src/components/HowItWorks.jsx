import { Refrigerator, Search, CookingPot } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: <Refrigerator size={40} className="text-green-600" />,
      title: "Add Ingredients",
      desc: "Choose what you have in your fridge.",
    },
    {
      icon: <Search size={40} className="text-green-600" />,
      title: "Find Recipes",
      desc: "We'll suggest recipes you can cook.",
    },
    {
      icon: <CookingPot size={40} className="text-green-600" />,
      title: "Cook & Enjoy",
      desc: "Follow the recipe and enjoy your meal.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-[#F8F9F4] rounded-2xl p-8 text-center shadow-sm hover:shadow-lg duration-300"
            >
              <div className="flex justify-center mb-4">{step.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-gray-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;