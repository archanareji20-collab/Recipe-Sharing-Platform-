const Recipe = require("../models/Recipe");
const mongoose = require("mongoose");

// Create a new recipe (any logged-in user)
exports.createRecipe = async (req, res) => {
  try {
    const { title, description, ingredients, steps, image } = req.body;

    if (!title || !ingredients || !steps) {
      return res.status(400).json({ error: "Title, ingredients, and steps are required" });
    }

    const recipe = await Recipe.create({
      title,
      description,
      ingredients,
      steps,
      image,
      createdBy: req.user.userId, // from JWT
      status: "pending", // mark as pending by default
    });

    res.status(201).json({
      message: "Recipe shared successfully! Pending admin approval.",
      recipe,
    });
  } catch (err) {
    console.error("Create recipe error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// Get all recipes (admin can filter pending if needed)
exports.getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 });
    res.json(recipes);
  } catch (err) {
    console.error("Get recipes error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// Get pending recipes (admin only)
exports.getPendingRecipes = async (req, res) => {
  try {
    const pendingRecipes = await Recipe.find({ status: "pending" }).sort({ createdAt: -1 });
    res.json(pendingRecipes);
  } catch (err) {
    console.error("Get pending recipes error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// Approve recipe (admin only)
exports.approveRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: "Invalid recipe ID" });

    const updatedRecipe = await Recipe.findByIdAndUpdate(id, { status: "approved" }, { new: true });
    if (!updatedRecipe) return res.status(404).json({ error: "Recipe not found" });

    res.json({ message: "Recipe approved successfully", recipe: updatedRecipe });
  } catch (err) {
    console.error("Approve recipe error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// Reject recipe (admin only)
exports.rejectRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: "Invalid recipe ID" });

    const updatedRecipe = await Recipe.findByIdAndUpdate(id, { status: "rejected" }, { new: true });
    if (!updatedRecipe) return res.status(404).json({ error: "Recipe not found" });

    res.json({ message: "Recipe rejected successfully", recipe: updatedRecipe });
  } catch (err) {
    console.error("Reject recipe error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
