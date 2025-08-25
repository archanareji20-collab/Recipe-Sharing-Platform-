const express = require("express");
const Recipe = require("../models/Recipe");
const { verifyToken, verifyAdmin } = require("../utility/auth");

const router = express.Router();
router.get("/pending/all", verifyAdmin, async (req, res) => {
  try {
    const pendingRecipes = await Recipe.find({ status: "pending" }).sort({ createdAt: -1 });
    res.json(pendingRecipes);
  } catch (err) {
    console.error("Get pending recipes error:", err);
    res.status(500).json({ error: "Failed to fetch pending recipes" });
  }
});

// 🔹 Share a New Recipe (any logged-in user)
router.post("/", verifyToken, async (req, res) => {
  try {
    const { title, description, ingredients, steps } = req.body;

    if (!title || !ingredients || !steps) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const recipe = new Recipe({
      title,
      description,
      ingredients,
      steps,
      createdBy: req.user.userId, // userId from JWT
      status: "pending", // pending admin approval by default
    });

    await recipe.save();
    res.status(201).json({ message: "Recipe shared successfully! Pending admin approval.", recipe });
  } catch (err) {
    console.error("Create recipe error:", err);
    res.status(500).json({ error: "Failed to share recipe" });
  }
});

// 🔹 Get all approved recipes (public)
router.get("/", async (req, res) => {
  try {
    const recipes = await Recipe.find({ status: "approved" }).sort({ createdAt: -1 });
    res.json(recipes);
  } catch (err) {
    console.error("Get approved recipes error:", err);
    res.status(500).json({ error: "Failed to fetch recipes" });
  }
});

// 🔹 Get all pending recipes (admin only)


// 🔹 Get all recipes (admin only)
router.get("/all", verifyAdmin, async (req, res) => {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 });
    res.json(recipes);
  } catch (err) {
    console.error("Get all recipes error:", err);
    res.status(500).json({ error: "Failed to fetch recipes" });
  }
});

// 🔹 Approve a recipe (admin only)
router.put("/:id/approve", verifyAdmin, async (req, res) => {
  try {
    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );

    if (!updatedRecipe) return res.status(404).json({ error: "Recipe not found" });
    res.json({ message: "Recipe approved successfully", recipe: updatedRecipe });
  } catch (err) {
    console.error("Approve recipe error:", err);
    res.status(500).json({ error: "Failed to approve recipe" });
  }
});

// 🔹 Reject a recipe (admin only)
router.put("/:id/reject", verifyAdmin, async (req, res) => {
  try {
    const updatedRecipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );

    if (!updatedRecipe) return res.status(404).json({ error: "Recipe not found" });
    res.json({ message: "Recipe rejected successfully", recipe: updatedRecipe });
  } catch (err) {
    console.error("Reject recipe error:", err);
    res.status(500).json({ error: "Failed to reject recipe" });
  }
});

// 🔹 Update recipe (admin only)
router.put("/:id", verifyAdmin, async (req, res) => {
  try {
    const updatedRecipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, { new: true });

    if (!updatedRecipe) return res.status(404).json({ error: "Recipe not found" });
    res.json({ message: "Recipe updated successfully", updatedRecipe });
  } catch (err) {
    console.error("Update recipe error:", err);
    res.status(500).json({ error: "Failed to update recipe" });
  }
});

// 🔹 Delete recipe (admin only)
router.delete("/:id", verifyAdmin, async (req, res) => {
  try {
    const deletedRecipe = await Recipe.findByIdAndDelete(req.params.id);

    if (!deletedRecipe) return res.status(404).json({ error: "Recipe not found" });
    res.json({ message: "Recipe deleted successfully" });
  } catch (err) {
    console.error("Delete recipe error:", err);
    res.status(500).json({ error: "Failed to delete recipe" });
  }
});

// 🔹 Get single recipe by ID (public)
router.get("/:id", async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ error: "Recipe not found" });
    res.json(recipe);
  } catch (err) {
    console.error("Get recipe by ID error:", err);
    res.status(500).json({ error: "Failed to fetch recipe" });
  }
});

module.exports = router;
