const express = require("express");
const router = express.Router();
const Donation = require("../models/Donation");

// CREATE a new donation
router.post("/", async (req, res) => {
  try {
    const newDonation = new Donation(req.body);
    await newDonation.save();
    res.status(201).json(newDonation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET all donations (for admin panel, if implemented)
router.get("/", async (req, res) => {
  try {
    const donations = await Donation.find().sort({ created_date: -1 });
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single donation
router.get("/:id", async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation)
      return res.status(404).json({ message: "Donation not found" });
    res.json(donation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE a donation (e.g., status change)
router.put("/:id", async (req, res) => {
  try {
    const updatedDonation = await Donation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedDonation)
      return res.status(404).json({ message: "Donation not found" });
    res.json(updatedDonation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a donation
router.delete("/:id", async (req, res) => {
  try {
    const deletedDonation = await Donation.findByIdAndDelete(req.params.id);
    if (!deletedDonation)
      return res.status(404).json({ message: "Donation not found" });
    res.json({ message: "Donation deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
