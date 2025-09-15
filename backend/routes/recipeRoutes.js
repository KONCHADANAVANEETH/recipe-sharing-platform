const express = require("express");
const router = express.Router();
const recipeController = require("../controllers/recipeController");
const { protect } = require("../middleware/authMiddleware");

// Recipe Routes
router.post("/", protect, (req, res) => recipeController.createRecipe(req, res));
router.get("/", (req, res) => recipeController.getRecipes(req, res));
router.get("/:id", (req, res) => recipeController.getRecipeById(req, res));
router.put("/:id", protect, (req, res) => recipeController.updateRecipe(req, res));
router.delete("/:id", protect, (req, res) => recipeController.deleteRecipe(req, res));

module.exports = router;
