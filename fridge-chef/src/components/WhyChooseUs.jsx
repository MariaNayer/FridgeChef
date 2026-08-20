import { Leaf, Clock3, Wallet } from "lucide-react";

const features = [
  {
    icon: <Leaf className="w-10 h-10 text-green-600" />,
    title: "Reduce Food Waste",
    description:
      "Use the ingredients you already have instead of throwing them away.",
  },
  {
    icon: <Clock3 className="w-10 h-10 text-green-600" />,
    title: "Save Time",
    description:
      "Get recipe ideas instantly without searching for hours.",
  },
  {
    icon: <Wallet className="w-10 h-10 text-green-600" />,
    title: "Save Money",
    description:
      "Cook more meals from what's already in your fridge.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">
            Why Choose FridgeChef?
          </h2>

          <p className="text-gray-500 mt-4">
            Make cooking easier, healthier, and smarter.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#F8FFF8] rounded-3xl p-8 text-center shadow-sm hover:shadow-xl transition"
            >
              <div className="flex justify-center mb-5">
                {feature.icon}
              </div>

              <h3 className="text-xl font-semibold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;