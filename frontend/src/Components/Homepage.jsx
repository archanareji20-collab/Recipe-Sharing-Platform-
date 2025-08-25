import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import  { useEffect, useState } from "react";
import axios from "axios";

const dishes = [
  { name: "Indian", image: "" },
  { name: "Chinese", image: "chinese.jpg" },
  { name: "Italian", image: "https://source.unsplash.com/400x300/?italian-food" },
  { name: "Mexican", image: "https://source.unsplash.com/400x300/?mexican-food" },
  { name: "Thai", image: "https://source.unsplash.com/400x300/?thai-food" },
  { name: "Japanese", image: "https://source.unsplash.com/400x300/?sushi" },
  { name: "French", image: "https://source.unsplash.com/400x300/?french-food" },
  { name: "Greek", image: "https://source.unsplash.com/400x300/?greek-food" },
  { name: "Spanish", image: "https://source.unsplash.com/400x300/?spanish-food" },
  { name: "American", image: "https://source.unsplash.com/400x300/?american-food" },
  { name: "Seafood", image: "https://source.unsplash.com/400x300/?seafood" },
  { name: "Desserts", image: "https://source.unsplash.com/400x300/?dessert" },
  { name: "Biryani", image: "https://source.unsplash.com/400x300/?biryani" },
  { name: "Pizza", image: "https://source.unsplash.com/400x300/?pizza" },
  { name: "Burgers", image: "https://source.unsplash.com/400x300/?burger" },
  { name: "Pasta", image: "https://source.unsplash.com/400x300/?pasta" },
  { name: "Salads", image: "https://source.unsplash.com/400x300/?salad" },
  { name: "Soups", image: "https://source.unsplash.com/400x300/?soup" },
  { name: "Street Food", image: "https://source.unsplash.com/400x300/?street-food" },
  { name: "Vegan", image: "https://source.unsplash.com/400x300/?vegan-food" },
];

const Homepage = () => {
  const navigate = useNavigate();

  const handleCreateRecipe = () => {
    navigate("/login", { state: { from: "/upload" } });
  };
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await axios.get("http://localhost:3002/recipes");
        setRecipes(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRecipes();
  }, []);
   const filteredRecipes = recipes.filter((recipe) =>
    recipe.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    
    <div className="w-full">
      {/* Header */}
      <header className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 shadow-md p-8 text-center">
        <h1 className="text-4xl font-bold text-white drop-shadow-lg">
          Recipe Sharing Platform
        </h1>
        <p className="text-pink-100 mt-2 font-medium text-lg">
          Discover, Cook, and Share Delicious Recipes
        </p>
      </header>

      {/* Search Bar */}
      <div className="w-full max-w-4xl mx-auto relative mt-6">
        <div className="w-full relative">
          <input
            type="text"
            placeholder="Search for recipes..."
            className="w-full px-5 py-3 rounded-2xl border border-pink-300 shadow-md 
                 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-700"
          />
          <button className="absolute right-3 top-2.5 text-pink-500 hover:text-purple-500 transition-colors">
            <Search size={24} />
          </button>
        </div>
      </div>

      {/* Featured Section */}
      <section className="px-6 py-12">
        <h2 className="text-3xl font-semibold text-gray-700 mb-8"> Featured Recipes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Chicken Curry Card */}
          <Link to="/recipe/chicken-curry">
            <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer">
              <img src="chicken.jpg" alt="Chicken Curry" className="w-full h-56 object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-bold">Chicken Curry</h3>
                <p className="text-gray-500 text-sm">A spicy and flavorful Indian dish</p>
              </div>
            </div>
          </Link>

          {/* Pasta Card */}
          <Link to="/recipe/pasta">
            <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer">
              <img src="pasta.jpg" alt="Pasta" className="w-full h-56 object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-bold">Creamy Pasta</h3>
                <p className="text-gray-500 text-sm">Classic Italian pasta with rich sauce</p>
              </div>
            </div>
          </Link>

          {/* Cake Card */}
          <Link to="/recipe/cake">
            <div className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition cursor-pointer">
              <img src="cake.jpg" alt="Cake" className="w-full h-56 object-cover" />
              <div className="p-5">
                <h3 className="text-xl font-bold">Chocolate Cake</h3>
                <p className="text-gray-500 text-sm">Moist, rich, and absolutely delicious</p>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="px-6 py-12">
        <h2 className="text-3xl font-semibold text-gray-700 mb-8"> Browse by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {dishes.map((dish, index) => (
            <div
              key={index}
              className="relative group cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
            >
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-40 object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <h3 className="text-white text-lg font-bold">{dish.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div>
        <h2 className="text-3xl font-bold text-black mb-8">
           Community Shared Recipes
        </h2>

        {filteredRecipes.length === 0 ? (
          <p className="text-gray-600 text-lg"> No recipes found!</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredRecipes.map((recipe) => (
              <div
                key={recipe._id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 duration-300"
              >
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-pink-600 mb-3">
                    {recipe.title}
                  </h2>
                  <p className="text-gray-700 mb-4">{recipe.description}</p>

                  <h3 className="font-semibold text-gray-800"> Ingredients:</h3>
                  <ul className="list-disc list-inside text-gray-600 mb-3 max-h-24 overflow-y-auto text-sm">
                    {recipe.ingredients.map((ing, i) => (
                      <li key={i}>{ing}</li>
                    ))}
                  </ul>

                  <h3 className="font-semibold text-gray-800"> Steps:</h3>
                  <ol className="list-decimal list-inside text-gray-600 max-h-28 overflow-y-auto text-sm">
                    {recipe.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
  

      {/* Footer */}
      <footer className="bg-orange-500 text-center text-white p-6 mt-12">
        <p>© 2025 Recipe Sharing Platform | Made by Archana</p>
      </footer>
    </div>
  );
};

export default Homepage;
