import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-[#F8F9F4]">

      {/* Decorative background */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-green-100/50 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 -left-40 w-80 h-80 bg-yellow-100/40 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-10 pb-20">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ================= LEFT ================= */}
          <div className="max-w-2xl">

            {/* Small badge */}
            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 shadow-sm px-4 py-2 rounded-full mb-6">
              <span className="flex items-center justify-center w-6 h-6 bg-green-100 rounded-full">
                ✨
              </span>

              <span className="text-sm font-semibold text-gray-700">
                Smart cooking made simple
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-gray-900">

              Turn your fridge

              <br />

              into something

              <br />

              <span className="text-green-600">
                delicious.
              </span>

            </h1>

            {/* Description */}
            <p className="text-gray-500 text-lg md:text-xl leading-8 mt-7 max-w-xl">
              Discover delicious recipes using the ingredients
              you already have at home. Less waste, more
              creativity, and better meals.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 mt-9">

              <button
                onClick={() => navigate("/ingredients")}
                className="group bg-green-600 hover:bg-green-700 text-white px-7 py-4 rounded-2xl font-semibold shadow-lg shadow-green-600/20 transition-all duration-300 hover:-translate-y-1"
              >
                Find a Recipe

                <span className="inline-block ml-2 group-hover:translate-x-1 transition">
                  →
                </span>
              </button>

              <button
                onClick={() => navigate("/how-it-works")}
                className="px-7 py-4 rounded-2xl font-semibold text-gray-700 border border-gray-200 bg-white/80 backdrop-blur hover:bg-white hover:-translate-y-1 transition-all duration-300"
              >
                How it works
              </button>

            </div>

            {/* Small stats */}
            <div className="flex items-center gap-8 mt-10">

              <div>
                <p className="text-2xl font-bold text-gray-900">
                  25+
                </p>

                <p className="text-sm text-gray-500">
                  Recipes
                </p>
              </div>

              <div className="w-px h-10 bg-gray-200"></div>

              <div>
                <p className="text-2xl font-bold text-gray-900">
                  30+
                </p>

                <p className="text-sm text-gray-500">
                  Ingredients
                </p>
              </div>

              <div className="w-px h-10 bg-gray-200"></div>

              <div>
                <p className="text-2xl font-bold text-gray-900">
                  ♡
                </p>

                <p className="text-sm text-gray-500">
                  Cook smarter
                </p>
              </div>

            </div>

          </div>

          {/* ================= RIGHT ================= */}
          <div className="relative">

            {/* Main image */}
            <div className="relative">

              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85"
                alt="Fresh ingredients"
                className="w-full h-[520px] object-cover rounded-[40px] shadow-2xl"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 rounded-[40px] bg-gradient-to-t from-black/25 via-transparent to-transparent"></div>

            </div>

            {/* Floating recipe card */}
            <div className="absolute left-5 bottom-6 md:left-8 md:bottom-8 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl p-4 flex items-center gap-4 max-w-[260px]">

              <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">

                <img
                  src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=200&q=80"
                  alt="Recipe"
                  className="w-full h-full object-cover"
                />

              </div>

              <div>

                <p className="text-xs text-green-600 font-semibold">
                  TODAY'S IDEA
                </p>

                <p className="font-bold text-gray-900">
                  Chicken Curry
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  ⏱ 30 min · Easy
                </p>

              </div>

            </div>

            {/* Floating ingredients badge */}
            <div className="absolute -top-5 -right-3 md:-right-6 bg-white rounded-2xl shadow-xl px-5 py-4">

              <div className="flex items-center gap-3">

                <div className="flex -space-x-2">

                  <span className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center border-2 border-white">
                    🍅
                  </span>

                  <span className="w-9 h-9 rounded-full bg-yellow-100 flex items-center justify-center border-2 border-white">
                    🧀
                  </span>

                  <span className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center border-2 border-white">
                    🥬
                  </span>

                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Your ingredients
                  </p>

                  <p className="font-bold text-gray-900">
                    Ready to cook!
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#F8F9F4] to-transparent pointer-events-none"></div>

    </section>
  );
};

export default Hero;