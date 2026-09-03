import { ChefHat } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        <div className="flex items-center gap-3">
          <ChefHat className="text-green-500" size={35} />
          <h2 className="text-2xl font-bold">
            FridgeChef
          </h2>
        </div>

        {/* <ul className="flex gap-8 my-8 md:my-0">
          <li className="hover:text-green-400 cursor-pointer">Home</li>
          <li className="hover:text-green-400 cursor-pointer">Recipes</li>
          <li className="hover:text-green-400 cursor-pointer">Categories</li>
          <li className="hover:text-green-400 cursor-pointer">About</li>
        </ul> */}

      </div>

      <p className="text-center text-gray-400 mt-8">
        © 2026 FridgeChef. All rights reserved.
      </p>

    </footer>
  );
};

export default Footer;