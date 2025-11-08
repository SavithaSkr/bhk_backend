const express = require("express");
const router = express.Router();
const ContactInquiry = require("../models/ContactInquiry");

// CREATE a new contact inquiry
router.post("/", async (req, res) => {
  try {
    const newInquiry = new ContactInquiry(req.body);
    await newInquiry.save();
    res.status(201).json(newInquiry);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET all contact inquiries (for admin panel, if implemented)
router.get("/", async (req, res) => {
  try {
    const inquiries = await ContactInquiry.find().sort({ created_date: -1 });
    res.json(inquiries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single contact inquiry
router.get("/:id", async (req, res) => {
  try {
    const inquiry = await ContactInquiry.findById(req.params.id);
    if (!inquiry) return res.status(404).json({ message: "Inquiry not found" });
    res.json(inquiry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE a contact inquiry
router.put("/:id", async (req, res) => {
  try {
    const updatedInquiry = await ContactInquiry.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedInquiry)
      return res.status(404).json({ message: "Inquiry not found" });
    res.json(updatedInquiry);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a contact inquiry
router.delete("/:id", async (req, res) => {
  try {
    const deletedInquiry = await ContactInquiry.findByIdAndDelete(
      req.params.id
    );
    if (!deletedInquiry)
      return res.status(404).json({ message: "Inquiry not found" });
    res.json({ message: "Inquiry deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
