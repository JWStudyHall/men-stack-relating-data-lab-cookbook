
const express = require('express');
const router = express.Router();


const Ingredient = require("../models/ingredient");

// INDEX – show all ingredients
const ingredientIndex = async (req, res) => {
  try {
    const ingredients = await Ingredient.find({});
    res.locals.ingredients = ingredients;
    res.render("ingredients/index.ejs");
  } catch (err) {
    console.log(err);
    res.redirect("/");
  }
};

// NEW – render form
const createIngredient = (req, res) => {
  res.render("ingredients/new.ejs");
};

// CREATE – save ingredient
const newIngredient = async (req, res) => {
  try {
    const ingredient = new Ingredient(req.body);
    await ingredient.save();
    res.redirect("/ingredients");
  } catch (err) {
    console.log(err);
    res.redirect("/");
  }
};

// SHOW – show one ingredient
const showIngredient = async (req, res) => {
  try {
    const ingredient = await Ingredient.findById(req.params.ingredientId);
    res.locals.ingredient = ingredient;
    res.render("ingredients/show.ejs");
  } catch (err) {
    console.log(err);
    res.redirect("/");
  }
};

module.exports = {
  ingredientIndex,
  createIngredient,
  newIngredient,
  showIngredient,
};
