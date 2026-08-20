const Newsletter = () => {
  return (
    <section className="py-20 bg-green-600">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold text-white">
          Stay Updated
        </h2>

        <p className="text-green-100 mt-4">
          Subscribe to receive the latest recipes and cooking tips.
        </p>

        <div className="mt-10 flex flex-col md:flex-row justify-center gap-4">

          <input
            type="email"
            placeholder="Enter your email"
            className="bg-white px-6 py-4 rounded-xl w-full md:w-96 outline-none"
          />

          <button className="bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-xl font-semibold transition">
            Subscribe
          </button>

        </div>

      </div>
    </section>
  );
};

export default Newsletter;