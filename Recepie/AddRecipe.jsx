import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddRecipe = () => {
  const [recipe, setRecipe] = useState({
    name: "",
    ingredients: "",
    measurements: "",
    cookingTime: "",
    image: "",
    details: ""
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setRecipe({ ...recipe, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/api/recipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(recipe),
    })
      .then((res) => res.json())
      .then(() => navigate("/"))
      .catch((err) => console.log(err));
  };

  return (
    <div className="p-10 text-center bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Add New Recipe</h1>
      <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white p-6 rounded shadow-lg">
        <input type="text" name="name" placeholder="Recipe Name" value={recipe.name} onChange={handleChange} className="w-full p-2 border rounded mb-4" required />
        <textarea name="ingredients" placeholder="Ingredients" value={recipe.ingredients} onChange={handleChange} className="w-full p-2 border rounded mb-4" required></textarea>
        <input type="text" name="measurements" placeholder="Measurements" value={recipe.measurements} onChange={handleChange} className="w-full p-2 border rounded mb-4" required />
        <input type="text" name="cookingTime" placeholder="Cooking Time" value={recipe.cookingTime} onChange={handleChange} className="w-full p-2 border rounded mb-4" required />
        <input type="text" name="image" placeholder="Image URL" value={recipe.image} onChange={handleChange} className="w-full p-2 border rounded mb-4" required />
        <textarea name="details" placeholder="More Details" value={recipe.details} onChange={handleChange} className="w-full p-2 border rounded mb-4" required></textarea>
        <button type="submit" className="p-2 bg-blue-500 text-white rounded w-full">Submit Recipe</button>
      </form>
    </div>
  );
};

export default AddRecipe;