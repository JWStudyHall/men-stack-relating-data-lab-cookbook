const express = require("express");
const router = express.Router();
const Recipe = require("../models/recipe.js");

router.get("/", controllers.recipeIndex);
router.get("/new", controllers.recipeNew);
router.post("/", controllers.recipeNew);
router.get("/:recipeId", controllers.indexRecipe);
router.delete("/:id", controllers.deleteRecipe);
router.get("/:id/edit", controllers.editRecipe);

module.exports = router;
