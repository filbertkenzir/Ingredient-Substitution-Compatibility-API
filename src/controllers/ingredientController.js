const mongoose = require("mongoose");
const Ingredient = require("../models/Ingredient");

// GET /api/ingredients?search=milk&category=Dairy&dietaryTag=vegan&allergenFree=soy
exports.getIngredients = async (req, res) => {
  try {
    const { search, category, dietaryTag, allergenFree } = req.query;
    const filter = {};

    if (search) filter.$text = { $search: search };
    if (category) filter.category = new RegExp(`^${category}$`, "i");
    if (dietaryTag) filter.dietaryTags = dietaryTag.toLowerCase();
    if (allergenFree) filter.allergens = { $nin: [allergenFree.toLowerCase()] };

    const ingredients = await Ingredient.find(filter).sort({ name: 1 });
    return res.status(200).json({
      success: true,
      count: ingredients.length,
      data: ingredients
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to retrieve ingredients", error: error.message });
  }
};

// GET /api/ingredients/:id
exports.getIngredientById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid ingredient ID" });
    }
    const ingredient = await Ingredient.findById(req.params.id);
    if (!ingredient) return res.status(404).json({ success: false, message: "Ingredient not found" });
    return res.status(200).json({ success: true, data: ingredient });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to retrieve ingredient", error: error.message });
  }
};

// POST /api/ingredients
exports.createIngredient = async (req, res) => {
  try {
    const { name, category } = req.body;
    if (!name || !category) {
      return res.status(400).json({ success: false, message: "Name and category are required" });
    }
    const ingredient = await Ingredient.create(req.body);
    return res.status(201).json({ success: true, message: "Ingredient created successfully", data: ingredient });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "Ingredient name already exists" });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    return res.status(500).json({ success: false, message: "Failed to create ingredient", error: error.message });
  }
};

// PUT /api/ingredients/:id
exports.updateIngredient = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid ingredient ID" });
    }
    const ingredient = await Ingredient.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true
    });
    if (!ingredient) return res.status(404).json({ success: false, message: "Ingredient not found" });
    return res.status(200).json({ success: true, message: "Ingredient updated successfully", data: ingredient });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "Ingredient name already exists" });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ success: false, message: error.message });
    }
    return res.status(500).json({ success: false, message: "Failed to update ingredient", error: error.message });
  }
};

// DELETE /api/ingredients/:id
exports.deleteIngredient = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid ingredient ID" });
    }
    const ingredient = await Ingredient.findByIdAndDelete(req.params.id);
    if (!ingredient) return res.status(404).json({ success: false, message: "Ingredient not found" });
    return res.status(200).json({ success: true, message: "Ingredient deleted successfully", data: ingredient });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to delete ingredient", error: error.message });
  }
};

// GET /api/ingredients/:id/substitutions
exports.getSubstitutions = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: "Invalid ingredient ID" });
    }
    const ingredient = await Ingredient.findById(req.params.id);
    if (!ingredient) return res.status(404).json({ success: false, message: "Ingredient not found" });
    return res.status(200).json({
      success: true,
      ingredient: ingredient.name,
      count: ingredient.substitutions.length,
      data: ingredient.substitutions
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to retrieve substitutions", error: error.message });
  }
};

// GET /api/ingredients/compatibility?ingredientA=Milk&ingredientB=Butter
// Compatibility is a curated score stored in the ingredient record, not a scientific guarantee.
exports.checkCompatibility = async (req, res) => {
  try {
    const { ingredientA, ingredientB } = req.query;
    if (!ingredientA || !ingredientB) {
      return res.status(400).json({
        success: false,
        message: "Query parameters ingredientA and ingredientB are required"
      });
    }

    const first = await Ingredient.findOne({ name: new RegExp(`^${escapeRegex(ingredientA)}$`, "i") });
    const second = await Ingredient.findOne({ name: new RegExp(`^${escapeRegex(ingredientB)}$`, "i") });

    if (!first || !second) {
      return res.status(404).json({ success: false, message: "One or both ingredients were not found" });
    }

    const match = first.compatibility.find(
      item => item.ingredientName.toLowerCase() === second.name.toLowerCase()
    );

    if (!match) {
      return res.status(200).json({
        success: true,
        ingredientA: first.name,
        ingredientB: second.name,
        compatible: null,
        message: "No compatibility data is available for this pair"
      });
    }

    return res.status(200).json({
      success: true,
      ingredientA: first.name,
      ingredientB: second.name,
      compatible: match.score >= 60,
      score: match.score,
      reason: match.reason
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to check compatibility", error: error.message });
  }
};

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
