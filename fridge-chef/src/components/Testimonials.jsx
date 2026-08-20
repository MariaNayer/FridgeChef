const testimonials = [
  {
    id: 1,
    name: "Sarah Ahmed",
    comment: "FridgeChef helped me cook delicious meals without buying extra ingredients.",
    image: "https://i.pravatar.cc/150?img=32",
  },
  {
    id: 2,
    name: "Mohamed Ali",
    comment: "The recipes are easy and saved me a lot of time.",
    image: "https://i.pravatar.cc/150?img=15",
  },
  {
    id: 3,
    name: "Mariam Nader",
    comment: "My favorite cooking website! Clean design and very useful.",
    image: "https://i.pravatar.cc/150?img=47",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-[#F8F9F4]">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            What Our Users Say
          </h2>

          <p className="text-gray-500 mt-3">
            Thousands of people are already using FridgeChef.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-3xl shadow p-8"
            >
              <img
                src={user.image}
                alt={user.name}
                className="w-16 h-16 rounded-full mx-auto"
              />

              <h3 className="text-center mt-4 font-bold text-lg">
                {user.name}
              </h3>

              <p className="text-center text-gray-500 mt-4">
                "{user.comment}"
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;