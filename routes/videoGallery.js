const express = require("express");
const router = express.Router();
const VideoGalleryItem = require("../models/VideoGalleryItem");

// CREATE a new video gallery item
router.post("/", async (req, res) => {
  try {
    const newItem = new VideoGalleryItem(req.body);
    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET all video gallery items
router.get("/", async (req, res) => {
  try {
    const { sortBy = "created_date", limit = 100 } = req.query;
    const items = await VideoGalleryItem.find()
      .sort({ [sortBy]: -1 })
      .limit(parseInt(limit));
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single video gallery item
router.get("/:id", async (req, res) => {
  try {
    const item = await VideoGalleryItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Video item not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE a video gallery item
router.put("/:id", async (req, res) => {
  try {
    const updatedItem = await VideoGalleryItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedItem)
      return res.status(404).json({ message: "Video item not found" });
    res.json(updatedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a video gallery item
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await VideoGalleryItem.findByIdAndDelete(req.params.id);
    if (!deletedItem)
      return res.status(404).json({ message: "Video item not found" });
    res.json({ message: "Video item deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
