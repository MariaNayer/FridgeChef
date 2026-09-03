import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import FindIngredients from "./pages/FindIngredients";
import Recipes from "./pages/Recipes";
import RecipeDetails from "./pages/RecipeDetails";
import ShoppingList from "./pages/ShoppingList";
import CookingMode from "./pages/CookingMode";
import MyFridge from "./pages/MyFridge";
import FoodWasteSaver from "./pages/FoodWasteSaver";
import HowItWorks from "./pages/HowItWorks";
import Saved from "./pages/Saved";
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/ingredients" element={<FindIngredients />} />

      <Route path="/recipes" element={<Recipes />} />

      <Route path="/recipe-details" element={<RecipeDetails />} />

      <Route path="/saved" element={<Saved />} />

      <Route path="/shopping-list" element={<ShoppingList />} />

      <Route path="/cooking-mode" element={<CookingMode />} />

      <Route path="/my-fridge" element={<MyFridge />} />

      <Route path="/how-it-works" element={<HowItWorks />} />




      <Route
        path="/food-waste-saver"
        element={<FoodWasteSaver />}
      />
    </Routes>
  );
};

export default App;
