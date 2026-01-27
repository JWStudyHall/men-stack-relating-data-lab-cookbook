const express = require("express");
const router = express.Router();

const User = require("../models/user.js");
const recipe = require("../models/recipe.js");

router.get("/", async (req, res) => {
  const recipes = await recipe.find({});
  res.render("recipes/index.ejs", { recipes });
});

const indexRecipe = async (req, res) => {
  try {
    const userId = req.session.user._id;

    const recipes = await Recipe.find({ owner: userId });

    res.locals.recipes = recipes;
    res.render("recipes/index.ejs");
  } catch (err) {
    console.log(err);
    res.redirect("/");
  }
};
const recipeNew = (req, res) => {
  res.render("recipes/new.ejs");
};

const editRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (recipe.owner.equals(req.session.user._id)) {
      res.render("recipes/edit.ejs", { recipe });
    } else {
      res.redirect("/");
    }
  } catch (err) {
    console.log(err);
    res.redirect("/");
  }
};

const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (recipe.owner.equals(req.session.user._id)) {
      await recipe.deleteOne();
      res.redirect("/recipes");
    } else {
      res.redirect("/");
    }
  } catch (err) {
    console.log(err);
    res.redirect("/");
  }
};

module.exports ={
    indexRecipe,
    recipeNew,
    editRecipe,
    deleteRecipe,
}