const express = require("express");
const router = express.Router();
const HeroImage = require("../models/HeroImage");

// CREATE a new hero image
router.post("/", async (req, res) => {
  try {
    const newImage = new HeroImage(req.body);
    await newImage.save();
    res.status(201).json(newImage);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET all hero images
router.get("/", async (req, res) => {
  try {
    const { sortBy = "display_order", isActive } = req.query;
    const filter = {};
    if (isActive === "true") {
      filter.is_active = true;
    }
    const images = await HeroImage.find(filter).sort({ [sortBy]: 1 }); // Default to ascending order for display_order
    res.json(images);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single hero image
router.get("/:id", async (req, res) => {
  try {
    const image = await HeroImage.findById(req.params.id);
    if (!image) return res.status(404).json({ message: "Image not found" });
    res.json(image);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE a hero image
router.put("/:id", async (req, res) => {
  try {
    const updatedImage = await HeroImage.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedImage)
      return res.status(404).json({ message: "Image not found" });
    res.json(updatedImage);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a hero image
router.delete("/:id", async (req, res) => {
  try {
    const deletedImage = await HeroImage.findByIdAndDelete(req.params.id);
    if (!deletedImage)
      return res.status(404).json({ message: "Image not found" });
    res.json({ message: "Image deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
