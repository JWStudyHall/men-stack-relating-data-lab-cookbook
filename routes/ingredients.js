const express = require("express");
const router = express.Router();
const Ingredient = require("../controllers/ingredients.js");

router.get("/", controllers.ingredientIndex);
router.get("/new", controllers.newIngredient);
router.post("/", controllers.createIngredient);
router.get("/:ingredientId", controllers.showIngredient);

module.exports = router;
  
 