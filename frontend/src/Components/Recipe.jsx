import React from "react";
import { useParams } from "react-router-dom";

const recipes = {
  "chicken-curry": {
    name: "Chicken Curry",
    description: "A spicy and flavorful Indian dish made with tender chicken, onions, tomatoes, and aromatic spices.",
    ingredients: [
      "500g chicken",
      "2 onions",
      "2 tomatoes",
      "2 tsp ginger-garlic paste",
      "Spices (turmeric, chili powder, coriander, garam masala)",
      "Oil & salt"
    ],
    steps: [
      "Heat oil in a pan and sauté onions until golden.",
      "Add ginger-garlic paste and fry for 2 minutes.",
      "Add tomatoes and spices, cook until oil separates.",
      "Add chicken pieces, stir well, and cook until tender.",
      "Garnish with coriander leaves and serve hot."
    ]
  },
  pasta: {
    name: "Creamy Pasta",
    description: "Classic Italian pasta with creamy white sauce.",
    ingredients: ["200g pasta", "1 cup cream", "Cheese", "Garlic", "Butter", "Salt & pepper"],
    steps: [
      "Boil pasta until al dente.",
      "In a pan, heat butter and sauté garlic.",
      "Add cream and cheese, stir well.",
      "Mix in pasta and cook for 2 minutes.",
      "Serve hot with herbs sprinkled."
    ]
  },
  cake: {
    name: "Chocolate Cake",
    description: "Moist, rich, and absolutely delicious chocolate cake.",
    ingredients: ["2 cups flour", "1 cup sugar", "1 cup cocoa powder", "2 eggs", "Butter", "Milk"],
    steps: [
      "Mix flour, cocoa, and sugar.",
      "Add eggs, butter, and milk, whisk well.",
      "Pour into a baking tin.",
      "Bake at 180°C for 30-35 mins.",
      "Cool and serve with frosting."
    ]
  }
};

const Recipe = () => {
  const { recipeId } = useParams();
  const recipe = recipes[recipeId];

  if (!recipe) return <h2 className="text-center mt-10">Recipe not found!</h2>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{recipe.name}</h1>
      <p className="mb-4 text-gray-600">{recipe.description}</p>

      <h2 className="text-xl font-semibold mt-6">Ingredients</h2>
      <ul className="list-disc list-inside">
        {recipe.ingredients.map((ing, i) => (
          <li key={i}>{ing}</li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold mt-6">Steps</h2>
      <ol className="list-decimal list-inside">
        {recipe.steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>
    </div>
  );
};

export default Recipe;
