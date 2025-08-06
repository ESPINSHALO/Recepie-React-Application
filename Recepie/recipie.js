const mongoose = require("mongoose");

const RecipeSchema = new mongoose.Schema({
  name: String,
  ingredients: String,
  measurements: String,
  cookingTime: String,
  image: String,
  details: String,
});

module.exports = mongoose.model("Recipe", RecipeSchema);