const express = require("express");
const router = express.Router();
const DonationCart = require("../models/DonationCart");

// CREATE a new cart item
router.post("/", async (req, res) => {
  try {
    const newCartItem = new DonationCart(req.body);
    await newCartItem.save();
    res.status(201).json(newCartItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET cart items by session ID
router.get("/:sessionId", async (req, res) => {
  try {
    const cartItems = await DonationCart.find({
      session_id: req.params.sessionId,
      status: "active",
    });
    res.json(cartItems);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE a cart item (e.g., change amount, recurring status)
router.put("/:id", async (req, res) => {
  try {
    const updatedItem = await DonationCart.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedItem)
      return res.status(404).json({ message: "Cart item not found" });
    res.json(updatedItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a cart item
router.delete("/:id", async (req, res) => {
  try {
    const deletedItem = await DonationCart.findByIdAndDelete(req.params.id);
    if (!deletedItem)
      return res.status(404).json({ message: "Cart item not found" });
    res.json({ message: "Cart item deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Clear cart for a session (e.g., after checkout)
router.post("/clear/:sessionId", async (req, res) => {
  try {
    await DonationCart.updateMany(
      { session_id: req.params.sessionId, status: "active" },
      { status: "completed" }
    );
    res.json({ message: "Cart cleared successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
