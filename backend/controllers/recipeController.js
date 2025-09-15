const Recipe = require("../models/recipeModel");

class RecipeController {
  async createRecipe(req, res) {
    try {
      const { title, description, ingredients, instructions } = req.body;

      const recipe = await Recipe.create({
        title,
        description,
        ingredients,
        instructions,
        createdBy: req.user.id,
      });

      res.status(201).json(recipe);
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
  }

  async getRecipes(req, res) {
    try {
      const recipes = await Recipe.find().populate("createdBy", "name email");
      res.json(recipes);
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
  }

  async getRecipeById(req, res) {
    try {
      const recipe = await Recipe.findById(req.params.id).populate("createdBy", "name email");
      if (!recipe) return res.status(404).json({ message: "Recipe not found" });

      res.json(recipe);
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
  }

  async updateRecipe(req, res) {
    try {
      const recipe = await Recipe.findById(req.params.id);
      if (!recipe) return res.status(404).json({ message: "Recipe not found" });

      if (recipe.createdBy.toString() !== req.user.id) {
        return res.status(401).json({ message: "Not authorized" });
      }

      recipe.title = req.body.title || recipe.title;
      recipe.description = req.body.description || recipe.description;
      recipe.ingredients = req.body.ingredients || recipe.ingredients;
      recipe.instructions = req.body.instructions || recipe.instructions;

      const updatedRecipe = await recipe.save();
      res.json(updatedRecipe);
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
  }

  async deleteRecipe(req, res) {
    try {
      const recipe = await Recipe.findById(req.params.id);
      if (!recipe) return res.status(404).json({ message: "Recipe not found" });

      if (recipe.createdBy.toString() !== req.user.id) {
        return res.status(401).json({ message: "Not authorized" });
      }

      await recipe.deleteOne();
      res.json({ message: "Recipe removed" });
    } catch (error) {
      res.status(500).json({ message: "Server Error", error: error.message });
    }
  }
}

module.exports = new RecipeController();
