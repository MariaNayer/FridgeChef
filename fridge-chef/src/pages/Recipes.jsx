import { useNavigate } from "react-router-dom";
import { useState } from "react";

const recipes = [
  {
    id: 1,
    name: "Chicken Tomato Pasta",
    image:
       "https://loremflickr.com/800/600/chicken,vegetables?lock=4",
    time: "30 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Tomato", "Pasta", "Garlic", "Onion"],
    instructions: [
      "Cook the pasta according to the package instructions.",
      "Heat olive oil and cook the chicken until golden.",
      "Add garlic, onion, and tomato and cook until soft.",
      "Add the cooked pasta and mix everything together.",
      "Serve hot and enjoy! 🍝",
    ],
  },

  {
    id: 2,
    name: "Creamy Chicken",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Milk", "Mushroom", "Garlic"],
    instructions: [
      "Cut the chicken into small pieces.",
      "Cook the chicken until golden.",
      "Add garlic and mushrooms.",
      "Pour in the milk and simmer.",
      "Serve hot. 🍗",
    ],
  },

  {
    id: 3,
    name: "Tomato Pasta",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Tomato", "Pasta", "Cheese", "Garlic"],
    instructions: [
      "Cook the pasta until tender.",
      "Saute the garlic.",
      "Add tomatoes and cook until soft.",
      "Mix the pasta with the tomato sauce.",
      "Top with cheese and serve. 🍝",
    ],
  },

  {
    id: 4,
    name: "Chicken & Vegetables",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    time: "35 min",
    difficulty: "Medium",
    ingredients: ["Chicken", "Carrot", "Bell Pepper", "Onion"],
    instructions: [
      "Cut the chicken and vegetables.",
      "Cook the chicken until golden.",
      "Add onion, carrot, and bell pepper.",
      "Cook until the vegetables are tender.",
      "Serve warm. 🥕",
    ],
  },

  {
    id: 5,
    name: "Cheesy Chicken Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Cheese", "Rice"],
    instructions: [
      "Cook the rice.",
      "Cook the chicken until golden.",
      "Add the cooked rice.",
      "Mix in the cheese.",
      "Serve hot. 🧀",
    ],
  },

  {
    id: 6,
    name: "Fresh Tomato Salad",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    time: "15 min",
    difficulty: "Easy",
    ingredients: ["Tomato", "Cucumber", "Onion"],
    instructions: [
      "Wash the vegetables.",
      "Cut the tomatoes and cucumber.",
      "Slice the onion.",
      "Mix everything together.",
      "Season and serve fresh. 🥗",
    ],
  },

  {
    id: 7,
    name: "Chicken Alfredo",
    image:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80",
    time: "35 min",
    difficulty: "Medium",
    ingredients: ["Chicken", "Pasta", "Milk", "Cheese", "Garlic"],
    instructions: [
      "Cook the pasta.",
      "Cook the chicken until golden.",
      "Saute garlic and add milk.",
      "Add cheese and stir until creamy.",
      "Mix everything together and serve. 🍝",
    ],
  },

  {
    id: 8,
    name: "Chicken Tacos",
    image:
      "https://images.heb.com/is/image/HEBGrocery/000150275-7",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Tortilla", "Tomato", "Onion", "Avocado"],
    instructions: [
      "Cook the chicken.",
      "Warm the tortillas.",
      "Chop the vegetables.",
      "Fill the tortillas.",
      "Fold and serve. 🌮",
    ],
  },

  {
    id: 9,
    name: "Garlic Butter Pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Pasta", "Garlic", "Butter", "Cheese"],
    instructions: [
      "Cook the pasta.",
      "Melt butter.",
      "Add garlic.",
      "Add pasta and mix well.",
      "Top with cheese. 🧄",
    ],
  },

  {
    id: 10,
    name: "Lemon Salmon",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Medium",
    ingredients: ["Salmon", "Lemon", "Garlic", "Butter", "Parsley"],
    instructions: [
      "Season the salmon.",
      "Melt butter and add garlic.",
      "Cook the salmon on both sides.",
      "Add lemon juice and parsley.",
      "Serve hot. 🍋",
    ],
  },

  {
    id: 11,
    name: "Garlic Shrimp Rice",
    image:
      "https://www.kitchenathoskins.com/wp-content/uploads/2019/07/garlic-butter-shrimp-rice-5.jpg",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Shrimp", "Rice", "Garlic", "Butter", "Lemon"],
    instructions: [
      "Cook the rice.",
      "Melt butter and saute garlic.",
      "Add shrimp and cook until pink.",
      "Add lemon juice.",
      "Serve over rice. 🍤",
    ],
  },

  {
    id: 12,
    name: "Avocado Toast",
    image:
      "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=800&q=80",
    time: "10 min",
    difficulty: "Easy",
    ingredients: ["Avocado", "Bread", "Egg", "Lemon"],
    instructions: [
      "Toast the bread.",
      "Mash the avocado with lemon.",
      "Cook the egg.",
      "Spread avocado on toast.",
      "Top with the egg. 🥑",
    ],
  },

  {
    id: 13,
    name: "Beef Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Medium",
    ingredients: ["Ground Beef", "Cheese", "Onion", "Tomato", "Bread"],
    instructions: [
      "Shape the ground beef into patties.",
      "Cook the patties.",
      "Add cheese.",
      "Toast the bread.",
      "Add tomato and onion and assemble. 🍔",
    ],
  },

  {
    id: 14,
    name: "Vegetable Omelette",
    image:
      "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=800&q=80",
    time: "15 min",
    difficulty: "Easy",
    ingredients: ["Egg", "Spinach", "Tomato", "Bell Pepper", "Peas"],
    instructions: [
      "Beat the eggs.",
      "Chop the vegetables.",
      "Cook the vegetables.",
      "Add the eggs.",
      "Cook until set. 🍳",
    ],
  },

  {
    id: 15,
    name: "Cheesy Baked Potato",
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
    time: "40 min",
    difficulty: "Easy",
    ingredients: ["Potato", "Cheese", "Butter"],
    instructions: [
      "Wash the potatoes.",
      "Bake until tender.",
      "Cut them open and add butter.",
      "Add cheese.",
      "Bake until the cheese melts. 🥔",
    ],
  },

  {
    id: 16,
    name: "Chicken Fried Rice",
    image:
      "https://www.recipetineats.com/wp-content/uploads/2019/07/Chicken-Fried-Rice_5.jpg",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Rice", "Egg", "Carrot", "Peas", "Onion"],
    instructions: [
      "Cook the chicken.",
      "Add onion, carrot and peas.",
      "Add cooked rice.",
      "Cook the egg.",
      "Mix everything together. 🍚",
    ],
  },

  {
    id: 17,
    name: "Chicken Quesadilla",
    image:
      "https://tastyhush.com/assets/images/1735312191615-5c88mmd2.webp",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Cheese", "Tortilla", "Tomato", "Bell Pepper"],
    instructions: [
      "Cook the chicken.",
      "Chop tomato and bell pepper.",
      "Place tortilla in a pan.",
      "Add chicken, vegetables and cheese.",
      "Fold and cook until golden. 🌯",
    ],
  },

  {
    id: 18,
    name: "Shrimp Tacos",
    image:
      "https://cupofyum.com/uploads/images/000/239/530/239530-shrimp-tacos-with-avocado-crema-3ce69ea99a7947d89ae39432960022f1.jpg",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Shrimp", "Tortilla", "Avocado", "Lemon", "Tomato"],
    instructions: [
      "Cook the shrimp.",
      "Warm the tortillas.",
      "Mash avocado with lemon.",
      "Add shrimp and vegetables.",
      "Fold and serve. 🌮",
    ],
  },

  {
    id: 19,
    name: "Beef Stir Fry",
    image:
      "https://www.recipetineats.com/wp-content/uploads/2015/12/Chinese-Beef-Stir-Fry_Pin-1.jpeg",
    time: "25 min",
    difficulty: "Medium",
    ingredients: ["Beef", "Carrot", "Bell Pepper", "Onion", "Garlic"],
    instructions: [
      "Slice the beef.",
      "Cook the beef in a hot pan.",
      "Add garlic and onion.",
      "Add carrot and bell pepper.",
      "Serve hot. 🥩",
    ],
  },

  {
    id: 20,
    name: "Greek Salad",
    image:
      "https://www.onceuponachef.com/images/2023/07/Greek-Salad.jpg",
    time: "15 min",
    difficulty: "Easy",
    ingredients: ["Tomato", "Cucumber", "Onion", "Cheese", "Bell Pepper"],
    instructions: [
      "Wash all vegetables.",
      "Cut tomato, cucumber and bell pepper.",
      "Slice the onion.",
      "Add cheese.",
      "Mix and serve fresh. 🥗",
    ],
  },

  {
    id: 21,
    name: "Vegetable Pasta",
    image:
      "https://images.akhbarelyom.com/images/images/large/20240404133352759.jpg",
    time: "25 min",
    difficulty: "Easy",
    ingredients: [
      "Pasta",
      "Tomato",
      "Carrot",
      "Broccoli",
      "Mushroom",
      "Bell Pepper",
    ],
    instructions: [
      "Cook the pasta.",
      "Chop the vegetables.",
      "Cook the vegetables.",
      "Add tomato.",
      "Mix with pasta and serve. 🍝",
    ],
  },

  {
    id: 22,
    name: "Chicken Mushroom Pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Medium",
    ingredients: ["Chicken", "Pasta", "Mushroom", "Milk", "Garlic"],
    instructions: [
      "Cook the pasta.",
      "Cook the chicken.",
      "Add garlic and mushrooms.",
      "Add milk and simmer.",
      "Mix with pasta and serve. 🍝",
    ],
  },

  {
    id: 23,
    name: "Chicken Rice Bowl",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Rice", "Carrot", "Cucumber", "Avocado"],
    instructions: [
      "Cook the rice.",
      "Cook the chicken.",
      "Cut the vegetables.",
      "Place rice and chicken in a bowl.",
      "Top with vegetables. 🥑",
    ],
  },

  {
    id: 24,
    name: "Creamy Mushroom Pasta",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Pasta", "Mushroom", "Milk", "Cheese", "Butter"],
    instructions: [
      "Cook the pasta.",
      "Melt butter and cook mushrooms.",
      "Add milk.",
      "Add cheese.",
      "Mix with pasta and serve. 🍄",
    ],
  },

  {
    id: 25,
    name: "Chicken Lemon Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Rice", "Lemon", "Garlic", "Parsley"],
    instructions: [
      "Cook the rice.",
      "Cook chicken with garlic.",
      "Add lemon juice.",
      "Mix chicken with rice.",
      "Garnish with parsley. 🍋",
    ],
  },

  {
    id: 26,
    name: "Beef Pasta",
    image:
      "https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Medium",
    ingredients: ["Beef", "Pasta", "Tomato", "Onion", "Garlic"],
    instructions: [
      "Cook the pasta.",
      "Slice the beef.",
      "Cook beef with onion and garlic.",
      "Add tomato.",
      "Mix with pasta and serve. 🍝",
    ],
  },

  {
    id: 27,
    name: "Chicken Coconut Curry",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
    time: "35 min",
    difficulty: "Medium",
    ingredients: ["Chicken", "Coconut Milk", "Tomato", "Onion", "Garlic"],
    instructions: [
      "Cut the chicken.",
      "Cook chicken with onion and garlic.",
      "Add tomato.",
      "Add coconut milk.",
      "Simmer and serve. 🍛",
    ],
  },

  {
    id: 28,
    name: "Salmon Rice Bowl",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Medium",
    ingredients: ["Salmon", "Rice", "Avocado", "Cucumber", "Lemon"],
    instructions: [
      "Cook the rice.",
      "Season the salmon with lemon.",
      "Cook the salmon.",
      "Cut avocado and cucumber.",
      "Place everything in a bowl. 🐟",
    ],
  },

  {
    id: 29,
    name: "Vegetable Fried Rice",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Rice", "Egg", "Carrot", "Peas", "Corn", "Onion"],
    instructions: [
      "Cook the rice.",
      "Cook the vegetables.",
      "Add rice.",
      "Cook the egg.",
      "Mix everything together. 🍚",
    ],
  },

  {
    id: 30,
    name: "Chicken Potato Bowl",
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
    time: "35 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Potato", "Carrot", "Onion", "Garlic"],
    instructions: [
      "Cut chicken and potatoes.",
      "Cook chicken with onion and garlic.",
      "Add potatoes and carrot.",
      "Cook until tender.",
      "Serve warm. 🥔",
    ],
  },

  {
    id: 31,
    name: "Shrimp Pasta",
    image:
      "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Shrimp", "Pasta", "Garlic", "Butter", "Lemon"],
    instructions: [
      "Cook the pasta.",
      "Melt butter.",
      "Add garlic.",
      "Cook shrimp until pink.",
      "Add lemon and pasta. 🍤",
    ],
  },

  {
    id: 32,
    name: "Beef Rice Bowl",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Medium",
    ingredients: ["Beef", "Rice", "Carrot", "Bell Pepper", "Onion"],
    instructions: [
      "Cook the rice.",
      "Slice the beef.",
      "Cook beef with onion.",
      "Add carrot and bell pepper.",
      "Serve over rice. 🥩",
    ],
  },

  {
    id: 33,
    name: "Spinach Cheese Omelette",
    image:
      "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=800&q=80",
    time: "15 min",
    difficulty: "Easy",
    ingredients: ["Egg", "Spinach", "Cheese", "Tomato", "Butter"],
    instructions: [
      "Beat the eggs.",
      "Chop spinach and tomato.",
      "Melt butter.",
      "Add vegetables and eggs.",
      "Add cheese and fold. 🍳",
    ],
  },

  {
    id: 34,
    name: "Chicken Mozzarella Wrap",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Tortilla", "Mozzarella", "Bell Pepper", "Tomato"],
    instructions: [
      "Cook the chicken.",
      "Chop tomato and bell pepper.",
      "Warm the tortilla.",
      "Add chicken, vegetables and mozzarella.",
      "Roll and serve. 🌯",
    ],
  },

  {
    id: 35,
    name: "Creamy Mushroom Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Rice", "Mushroom", "Milk", "Cheese", "Butter"],
    instructions: [
      "Cook the rice.",
      "Melt butter.",
      "Cook mushrooms.",
      "Add milk and cheese.",
      "Mix with rice and serve. 🍄",
    ],
  },

  {
    id: 36,
    name: "Vegetable Tortilla Wrap",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80",
    time: "15 min",
    difficulty: "Easy",
    ingredients: [
      "Tortilla",
      "Avocado",
      "Tomato",
      "Cucumber",
      "Bell Pepper",
      "Corn",
    ],
    instructions: [
      "Chop the vegetables.",
      "Mash the avocado.",
      "Warm the tortilla.",
      "Add vegetables and corn.",
      "Roll and serve fresh. 🌯",
    ],
  },

  {
    id: 37,
    name: "Beef Stuffed Potato",
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
    time: "40 min",
    difficulty: "Medium",
    ingredients: ["Potato", "Ground Beef", "Onion", "Cheese", "Tomato"],
    instructions: [
      "Bake the potatoes until tender.",
      "Cook ground beef with onion.",
      "Add tomato.",
      "Cut the potatoes open.",
      "Fill with beef and cheese. 🥔",
    ],
  },

  {
    id: 38,
    name: "Garlic Butter Salmon",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Salmon", "Butter", "Garlic", "Lemon", "Parsley"],
    instructions: [
      "Season the salmon.",
      "Melt butter and add garlic.",
      "Cook the salmon.",
      "Add lemon juice.",
      "Garnish with parsley. 🐟",
    ],
  },

  {
    id: 39,
    name: "Chicken Vegetable Pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Medium",
    ingredients: [
      "Chicken",
      "Pasta",
      "Broccoli",
      "Carrot",
      "Bell Pepper",
      "Garlic",
    ],
    instructions: [
      "Cook the pasta.",
      "Cook the chicken.",
      "Add garlic and vegetables.",
      "Cook until tender.",
      "Mix everything with pasta. 🍝",
    ],
  },

  {
    id: 40,
    name: "Cheesy Vegetable Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Rice", "Cheese", "Broccoli", "Peas", "Corn", "Carrot"],
    instructions: [
      "Cook the rice.",
      "Cook the vegetables.",
      "Add the cooked rice.",
      "Mix everything together.",
      "Add cheese and serve. 🧀",
    ],
  },

  // 41
  {
    id: 41,
    name: "Chicken Avocado Salad",
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Avocado", "Tomato", "Cucumber"],
    instructions: [
      "Cook the chicken.",
      "Cut the vegetables.",
      "Slice the avocado.",
      "Mix everything together.",
      "Serve fresh. 🥑",
    ],
  },

  // 42
  {
    id: 42,
    name: "Chicken Garlic Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Rice", "Garlic", "Butter"],
    instructions: [
      "Cook the rice.",
      "Cook the chicken.",
      "Saute garlic in butter.",
      "Mix chicken with rice.",
      "Serve hot. 🍚",
    ],
  },

  // 43
  {
    id: 43,
    name: "Cheese Tomato Toast",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
    time: "10 min",
    difficulty: "Easy",
    ingredients: ["Bread", "Tomato", "Cheese"],
    instructions: [
      "Toast the bread.",
      "Slice the tomato.",
      "Add tomato to the bread.",
      "Top with cheese.",
      "Toast until cheese melts. 🍅",
    ],
  },

  // 44
  {
    id: 44,
    name: "Egg Cheese Sandwich",
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
    time: "15 min",
    difficulty: "Easy",
    ingredients: ["Egg", "Cheese", "Bread", "Tomato"],
    instructions: [
      "Cook the egg.",
      "Toast the bread.",
      "Add cheese and tomato.",
      "Place the egg inside.",
      "Serve warm. 🥪",
    ],
  },

  // 45
  {
    id: 45,
    name: "Creamy Garlic Chicken",
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Medium",
    ingredients: ["Chicken", "Milk", "Garlic", "Butter", "Cheese"],
    instructions: [
      "Cut the chicken.",
      "Cook chicken in butter.",
      "Add garlic.",
      "Add milk and cheese.",
      "Simmer and serve. 🍗",
    ],
  },

  // 46
  {
    id: 46,
    name: "Chicken Broccoli Rice",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Broccoli", "Rice", "Carrot"],
    instructions: [
      "Cook the rice.",
      "Cook the chicken.",
      "Steam the broccoli.",
      "Add carrot.",
      "Mix everything together. 🥦",
    ],
  },

  // 47
  {
    id: 47,
    name: "Tuna Pasta",
    image:
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Pasta", "Tomato", "Cheese", "Lemon"],
    instructions: [
      "Cook the pasta.",
      "Prepare the tomato sauce.",
      "Add lemon juice.",
      "Mix with pasta.",
      "Add cheese and serve. 🍝",
    ],
  },

  // 48
  {
    id: 48,
    name: "Vegetable Egg Rice",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Rice", "Egg", "Carrot", "Corn", "Peas"],
    instructions: [
      "Cook the rice.",
      "Cook the vegetables.",
      "Add the rice.",
      "Add the egg.",
      "Mix everything together. 🍚",
    ],
  },

  // 49
  {
    id: 49,
    name: "Chicken Tomato Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Tomato", "Rice", "Onion"],
    instructions: [
      "Cook the rice.",
      "Cook the chicken.",
      "Add onion and tomato.",
      "Mix with rice.",
      "Serve hot. 🍅",
    ],
  },

  // 50
  {
    id: 50,
    name: "Mushroom Cheese Toast",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
    time: "15 min",
    difficulty: "Easy",
    ingredients: ["Bread", "Mushroom", "Cheese", "Butter"],
    instructions: [
      "Toast the bread.",
      "Cook mushrooms in butter.",
      "Add mushrooms to bread.",
      "Top with cheese.",
      "Bake until golden. 🍄",
    ],
  },

  // 51
  {
    id: 51,
    name: "Chicken Potato Skillet",
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
    time: "35 min",
    difficulty: "Medium",
    ingredients: ["Chicken", "Potato", "Onion", "Garlic"],
    instructions: [
      "Cut the chicken and potatoes.",
      "Cook the chicken.",
      "Add potatoes.",
      "Add onion and garlic.",
      "Cook until tender. 🥔",
    ],
  },

  // 52
  {
    id: 52,
    name: "Avocado Egg Salad",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    time: "15 min",
    difficulty: "Easy",
    ingredients: ["Avocado", "Egg", "Tomato", "Cucumber"],
    instructions: [
      "Boil the eggs.",
      "Cut the vegetables.",
      "Slice the avocado.",
      "Mix everything together.",
      "Serve fresh. 🥑",
    ],
  },

  // 53
  {
    id: 53,
    name: "Beef Tomato Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Medium",
    ingredients: ["Beef", "Tomato", "Rice", "Onion"],
    instructions: [
      "Cook the rice.",
      "Cut the beef.",
      "Cook beef with onion.",
      "Add tomato.",
      "Serve over rice. 🥩",
    ],
  },

  // 54
  {
    id: 54,
    name: "Chicken Cheese Sandwich",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Cheese", "Bread", "Tomato"],
    instructions: [
      "Cook the chicken.",
      "Toast the bread.",
      "Add chicken and tomato.",
      "Add cheese.",
      "Toast until golden. 🥪",
    ],
  },

  // 55
  {
    id: 55,
    name: "Garlic Mushroom Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Rice", "Mushroom", "Garlic", "Butter"],
    instructions: [
      "Cook the rice.",
      "Melt butter.",
      "Cook mushrooms with garlic.",
      "Add the rice.",
      "Mix and serve. 🍄",
    ],
  },

  // 56
  {
    id: 56,
    name: "Chicken Lemon Salad",
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Lemon", "Cucumber", "Tomato"],
    instructions: [
      "Cook the chicken.",
      "Cut the vegetables.",
      "Add lemon juice.",
      "Mix everything together.",
      "Serve fresh. 🍋",
    ],
  },

  // 57
  {
    id: 57,
    name: "Cheesy Potato Wedges",
    image:
      "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
    time: "35 min",
    difficulty: "Easy",
    ingredients: ["Potato", "Cheese", "Butter"],
    instructions: [
      "Cut potatoes into wedges.",
      "Bake until golden.",
      "Add butter.",
      "Top with cheese.",
      "Bake until melted. 🧀",
    ],
  },

  // 58
  {
    id: 58,
    name: "Shrimp Garlic Pasta",
    image:
      "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Shrimp", "Pasta", "Garlic", "Butter"],
    instructions: [
      "Cook the pasta.",
      "Melt butter.",
      "Add garlic.",
      "Cook shrimp.",
      "Mix everything together. 🍤",
    ],
  },

  // 59
  {
    id: 59,
    name: "Chicken Spinach Pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Medium",
    ingredients: ["Chicken", "Pasta", "Spinach", "Cheese"],
    instructions: [
      "Cook the pasta.",
      "Cook the chicken.",
      "Add spinach.",
      "Add cheese.",
      "Mix with pasta and serve. 🍝",
    ],
  },

  // 60
  {
    id: 60,
    name: "Vegetable Cheese Omelette",
    image:
      "https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=800&q=80",
    time: "15 min",
    difficulty: "Easy",
    ingredients: ["Egg", "Cheese", "Tomato", "Bell Pepper"],
    instructions: [
      "Beat the eggs.",
      "Chop the vegetables.",
      "Cook the vegetables.",
      "Add the eggs.",
      "Add cheese and fold. 🍳",
    ],
  },

  // 61
  {
    id: 61,
    name: "Chicken Avocado Wrap",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Avocado", "Tortilla", "Tomato"],
    instructions: [
      "Cook the chicken.",
      "Mash the avocado.",
      "Warm the tortilla.",
      "Add chicken and tomato.",
      "Roll and serve. 🌯",
    ],
  },

  // 62
  {
    id: 62,
    name: "Beef Cheese Wrap",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Medium",
    ingredients: ["Beef", "Cheese", "Tortilla", "Onion"],
    instructions: [
      "Cook the beef.",
      "Cook the onion.",
      "Warm the tortilla.",
      "Add beef and cheese.",
      "Roll and serve. 🌯",
    ],
  },

  // 63
  {
    id: 63,
    name: "Salmon Avocado Salad",
    image:
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Medium",
    ingredients: ["Salmon", "Avocado", "Cucumber", "Lemon"],
    instructions: [
      "Cook the salmon.",
      "Cut the vegetables.",
      "Slice the avocado.",
      "Add lemon juice.",
      "Mix and serve. 🐟",
    ],
  },

  // 64
  {
    id: 64,
    name: "Creamy Chicken Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Medium",
    ingredients: ["Chicken", "Rice", "Milk", "Cheese"],
    instructions: [
      "Cook the rice.",
      "Cook the chicken.",
      "Add milk.",
      "Add cheese.",
      "Mix with rice and serve. 🍚",
    ],
  },

  // 65
  {
    id: 65,
    name: "Tomato Cheese Pasta",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Tomato", "Pasta", "Cheese", "Onion"],
    instructions: [
      "Cook the pasta.",
      "Cook onion and tomato.",
      "Add cheese.",
      "Mix with pasta.",
      "Serve hot. 🍝",
    ],
  },

  // 66
  {
    id: 66,
    name: "Chicken Corn Bowl",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Corn", "Rice", "Avocado"],
    instructions: [
      "Cook the rice.",
      "Cook the chicken.",
      "Add corn.",
      "Cut the avocado.",
      "Place everything in a bowl. 🌽",
    ],
  },

  // 67
  {
    id: 67,
    name: "Vegetable Rice Bowl",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Rice", "Carrot", "Broccoli", "Corn"],
    instructions: [
      "Cook the rice.",
      "Cook the vegetables.",
      "Add rice.",
      "Mix everything.",
      "Serve warm. 🥦",
    ],
  },

  // 68
  {
    id: 68,
    name: "Garlic Butter Chicken",
    image:
      "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Garlic", "Butter", "Parsley"],
    instructions: [
      "Cut the chicken.",
      "Melt butter.",
      "Add garlic.",
      "Cook chicken until golden.",
      "Garnish with parsley. 🍗",
    ],
  },

  // 69
  {
    id: 69,
    name: "Egg Avocado Toast",
    image:
      "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=800&q=80",
    time: "10 min",
    difficulty: "Easy",
    ingredients: ["Egg", "Avocado", "Bread", "Lemon"],
    instructions: [
      "Toast the bread.",
      "Mash the avocado.",
      "Cook the egg.",
      "Spread avocado on toast.",
      "Add the egg. 🥑",
    ],
  },

  // 70
  {
    id: 70,
    name: "Beef Vegetable Bowl",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Medium",
    ingredients: ["Beef", "Carrot", "Bell Pepper", "Rice"],
    instructions: [
      "Cook the rice.",
      "Slice the beef.",
      "Cook beef with vegetables.",
      "Add carrot and bell pepper.",
      "Serve over rice. 🥩",
    ],
  },

  // 71
  {
    id: 71,
    name: "Chicken Tomato Wrap",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Tomato", "Tortilla", "Cheese"],
    instructions: [
      "Cook the chicken.",
      "Chop the tomato.",
      "Warm the tortilla.",
      "Add chicken, tomato and cheese.",
      "Roll and serve. 🌯",
    ],
  },

  // 72
  {
    id: 72,
    name: "Mushroom Garlic Pasta",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Pasta", "Mushroom", "Garlic", "Butter"],
    instructions: [
      "Cook the pasta.",
      "Melt butter.",
      "Cook mushrooms with garlic.",
      "Add pasta.",
      "Mix and serve. 🍄",
    ],
  },

  // 73
  {
    id: 73,
    name: "Chicken Peas Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Rice", "Peas", "Carrot"],
    instructions: [
      "Cook the rice.",
      "Cook the chicken.",
      "Add peas.",
      "Add carrot.",
      "Mix everything together. 🍚",
    ],
  },

  // 74
  {
    id: 74,
    name: "Cheesy Chicken Wrap",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Cheese", "Tortilla", "Bell Pepper"],
    instructions: [
      "Cook the chicken.",
      "Cook the bell pepper.",
      "Warm the tortilla.",
      "Add chicken, pepper and cheese.",
      "Roll and serve. 🧀",
    ],
  },

  // 75
  {
    id: 75,
    name: "Lemon Garlic Shrimp",
    image:
      "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Shrimp", "Lemon", "Garlic", "Butter"],
    instructions: [
      "Melt the butter.",
      "Add garlic.",
      "Cook shrimp until pink.",
      "Add lemon juice.",
      "Serve hot. 🍤",
    ],
  },

  // 76
  {
    id: 76,
    name: "Vegetable Cheese Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    time: "25 min",
    difficulty: "Easy",
    ingredients: ["Rice", "Cheese", "Corn", "Peas", "Carrot"],
    instructions: [
      "Cook the rice.",
      "Cook the vegetables.",
      "Add rice.",
      "Add cheese.",
      "Mix and serve. 🧀",
    ],
  },

  // 77
  {
    id: 77,
    name: "Chicken Mushroom Rice",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Medium",
    ingredients: ["Chicken", "Mushroom", "Rice", "Garlic"],
    instructions: [
      "Cook the rice.",
      "Cook the chicken.",
      "Add mushrooms.",
      "Add garlic.",
      "Mix everything together. 🍄",
    ],
  },

  // 78
  {
    id: 78,
    name: "Fresh Avocado Salad",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    time: "10 min",
    difficulty: "Easy",
    ingredients: ["Avocado", "Tomato", "Cucumber", "Lemon"],
    instructions: [
      "Wash the vegetables.",
      "Cut tomato and cucumber.",
      "Slice avocado.",
      "Add lemon juice.",
      "Mix and serve fresh. 🥑",
    ],
  },

  // 79
  {
    id: 79,
    name: "Beef Garlic Pasta",
    image:
      "https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=800&q=80",
    time: "30 min",
    difficulty: "Medium",
    ingredients: ["Beef", "Pasta", "Garlic", "Onion"],
    instructions: [
      "Cook the pasta.",
      "Slice the beef.",
      "Cook beef with onion.",
      "Add garlic.",
      "Mix with pasta and serve. 🍝",
    ],
  },

  // 80
  {
    id: 80,
    name: "Chicken Garden Salad",
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=80",
    time: "20 min",
    difficulty: "Easy",
    ingredients: ["Chicken", "Tomato", "Cucumber", "Carrot", "Avocado"],
    instructions: [
      "Cook the chicken.",
      "Wash all vegetables.",
      "Cut tomato, cucumber and carrot.",
      "Add sliced avocado.",
      "Mix everything together and serve. 🥗",
    ],
  },
];

const Recipes = () => {
  const navigate = useNavigate();

  const savedIngredients = localStorage.getItem("selectedIngredients");

  const selectedIngredients = savedIngredients
    ? JSON.parse(savedIngredients)
    : [];

  const savedRecipes = JSON.parse(
    localStorage.getItem("savedRecipes") || "[]"
  );

  const [bookmarkedRecipes, setBookmarkedRecipes] = useState(savedRecipes);

  const toggleBookmark = (recipe) => {
    const isSaved = bookmarkedRecipes.some(
      (item) => item.id === recipe.id
    );

    let updatedRecipes;

    if (isSaved) {
      updatedRecipes = bookmarkedRecipes.filter(
        (item) => item.id !== recipe.id
      );
    } else {
      updatedRecipes = [...bookmarkedRecipes, recipe];
    }

    setBookmarkedRecipes(updatedRecipes);

    localStorage.setItem(
      "savedRecipes",
      JSON.stringify(updatedRecipes)
    );
  };

  const isBookmarked = (recipeId) => {
    return bookmarkedRecipes.some(
      (item) => item.id === recipeId
    );
  };

  const filteredRecipes =
    selectedIngredients.length === 0
      ? recipes
      : recipes
          .map((recipe) => {
            const availableCount = recipe.ingredients.filter(
              (ingredient) =>
                selectedIngredients.some(
                  (selected) =>
                    selected.name?.toLowerCase() ===
                    ingredient.toLowerCase()
                )
            ).length;

            return {
              ...recipe,
              availableCount,
            };
          })
          .filter((recipe) => recipe.availableCount > 0)
          .sort(
            (a, b) => b.availableCount - a.availableCount
          );

  return (
    <section className="min-h-screen bg-[#F8FAF5] py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-green-600 font-semibold text-lg mb-2">
            FridgeChef
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Recipes for You 🍳
          </h1>

          <p className="text-gray-500 text-lg">
            Delicious recipes based on what you have in your fridge.
          </p>
        </div>

        {/* Ingredients */}
        <div className="bg-white rounded-2xl shadow-sm p-5 mb-10">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Your Ingredients
          </h2>

          <div className="flex flex-wrap gap-3">
            {selectedIngredients.length === 0 ? (
              <p className="text-gray-400">
                No ingredients selected.
              </p>
            ) : (
              selectedIngredients.map((item) => (
                <span
                  key={item.name}
                  className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium"
                >
                  {item.icon} {item.name}
                </span>
              ))
            )}
          </div>
        </div>

        {/* Results title */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Recommended Recipes
          </h2>

          <p className="text-gray-500 mt-1">
            We found {filteredRecipes.length} recipes for you
          </p>
        </div>

        {/* No recipes */}
        {filteredRecipes.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center shadow-sm">

            <div className="text-5xl mb-4">
              😔
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              No recipes found
            </h3>

            <p className="text-gray-500 mb-6">
              Try selecting different ingredients.
            </p>

            <button
              onClick={() => navigate("/ingredients")}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold"
            >
              Choose Ingredients
            </button>

          </div>
        ) : (

          /* Recipes Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

            {filteredRecipes.map((recipe) => {

              const bookmarked = isBookmarked(recipe.id);

              const missingIngredients =
                recipe.ingredients.filter(
                  (ingredient) =>
                    !selectedIngredients.some(
                      (selected) =>
                        selected.name?.toLowerCase() ===
                        ingredient.toLowerCase()
                    )
                );

              return (
                <div
                  key={recipe.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
                >

                  {/* Image */}
                  <div className="h-56 overflow-hidden relative">

                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Bookmark */}
                    <button
                      onClick={() => toggleBookmark(recipe)}
                      className={`absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-all duration-200 ${
                        bookmarked
                          ? "bg-green-600 text-white scale-105"
                          : "bg-white/95 text-gray-700 hover:bg-green-50 hover:text-green-600"
                      }`}
                      aria-label={
                        bookmarked
                          ? "Remove from saved recipes"
                          : "Save recipe"
                      }
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill={
                          bookmarked
                            ? "currentColor"
                            : "none"
                        }
                        stroke="currentColor"
                        strokeWidth="2"
                        className="w-5 h-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 5.5A2.5 2.5 0 0 1 7.5 3h9A2.5 2.5 0 0 1 19 5.5V21l-7-4-7 4V5.5Z"
                        />
                      </svg>
                    </button>

                  </div>

                  {/* Card Content */}
                  <div className="p-5">

                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {recipe.name}
                    </h3>

                    {/* Available ingredients */}
                    {selectedIngredients.length > 0 && (
                      <div className="mb-4">

                        <p className="text-sm font-semibold text-green-600 mb-1">
                          🟢 {recipe.availableCount}/
                          {recipe.ingredients.length} ingredients available
                        </p>

                        {missingIngredients.length > 0 && (
                          <p className="text-xs text-gray-500">
                            Missing:{" "}
                            <span className="text-orange-600 font-medium">
                              {missingIngredients.join(", ")}
                            </span>
                          </p>
                        )}

                      </div>
                    )}

                    {/* Ingredients */}
                    <p className="text-gray-500 text-sm mb-4">
                      {recipe.ingredients.join(", ")}
                    </p>

                    {/* Time & Difficulty */}
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-5">
                      <span>⏱️ {recipe.time}</span>
                      <span>👨‍🍳 {recipe.difficulty}</span>
                    </div>

                    {/* View Recipe */}
                    <button
                      onClick={() =>
                        navigate("/recipe-details", {
                          state: { recipe },
                        })
                      }
                      className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
                    >
                      View Recipe →
                    </button>

                  </div>
                </div>
              );
            })}

          </div>
        )}

      </div>
    </section>
  );
};

export default Recipes;