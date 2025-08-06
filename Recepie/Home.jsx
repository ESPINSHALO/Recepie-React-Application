import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/recipes")
      .then((res) => res.json())
      .then((data) => setRecipes(data))
      .catch((err) => console.log(err));
  }, []);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-10 text-center bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-6">Recipe Platform</h1>
      <input
        type="text"
        placeholder="Search recipes..."
        value={search}
        onChange={handleSearch}
        className="p-2 border rounded w-1/2 mb-4"
      />
      <Link to="/add-recipe">
        <button className="ml-4 p-2 bg-blue-500 text-white rounded">Add New Recipe</button>
      </Link>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-4">
        {filteredRecipes.map((recipe) => (
          <div key={recipe._id} className="border rounded-lg p-4 shadow-lg">
            <img src={recipe.image} alt={recipe.name} className="w-full h-40 object-cover rounded-lg" />
            <h2 className="text-xl font-semibold mt-2">{recipe.name}</h2>
            <Link to={`/recipe/${recipe._id}`} className="text-blue-500 mt-2 inline-block">
              View Recipe
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;