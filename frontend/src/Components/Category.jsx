import React from "react";
import { useParams } from "react-router-dom";

const recipesByCategory = {
  indian: [
    { name: "Butter Chicken", image: "" },
    { name: "Paneer Tikka", image: "" },
    { name: "Biryani", image: "" },
  ],
  chinese: [
    { name: "Noodles", image: "" },
    { name: "Fried Rice", image: "" },
    { name: "Spring Rolls", image: "" },
  ],
  italian: [
    { name: "Pizza", image: "" },
    { name: "Pasta", image: "" },
    { name: "Lasagna", image: "" },
  ],
};

const Category = () => {
  const { categoryName } = useParams();
  const recipes = recipesByCategory[categoryName] || [];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 capitalize">{categoryName} Recipes</h1>
      {recipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe, index) => (
            <div
              key={index}
              className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
            >
              <img
                src={recipe.image}
                alt={recipe.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-bold">{recipe.name}</h3>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">No recipes found for this category.</p>
      )}
    </div>
  );
};

export default Category;
