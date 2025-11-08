const express = require("express");
const router = express.Router();
const GoogleDriveImage = require("../models/GoogleDriveImage");

// CREATE a new gallery image
router.post("/", async (req, res) => {
  try {
    const newImage = new GoogleDriveImage(req.body);
    await newImage.save();
    res.status(201).json(newImage);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET all gallery images
router.get("/", async (req, res) => {
  try {
    const { sortBy = "created_date", limit = 100 } = req.query; // Default sort by creation date
    const images = await GoogleDriveImage.find()
      .sort({ [sortBy]: -1 })
      .limit(parseInt(limit));
    res.json(images);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single gallery image
router.get("/:id", async (req, res) => {
  try {
    const image = await GoogleDriveImage.findById(req.params.id);
    if (!image) return res.status(404).json({ message: "Image not found" });
    res.json(image);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE a gallery image
router.put("/:id", async (req, res) => {
  try {
    const updatedImage = await GoogleDriveImage.findByIdAndUpdate(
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

// DELETE a gallery image
router.delete("/:id", async (req, res) => {
  try {
    const deletedImage = await GoogleDriveImage.findByIdAndDelete(
      req.params.id
    );
    if (!deletedImage)
      return res.status(404).json({ message: "Image not found" });
    res.json({ message: "Image deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
