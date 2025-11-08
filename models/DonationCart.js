const mongoose = require("mongoose");

const DonationCartSchema = new mongoose.Schema({
  session_id: { type: String, required: true },
  donation_category: {
    type: String,
    enum: [
      "General Donation",
      "Pooja Sponsorship",
      "Neivethiyam",
      "Annadhanam",
      "Flower",
      "Vashtram / Cloth Donation",
      "Aabharanam / Abhushanam",
    ],
    required: true,
  },
  amount: { type: Number, required: true, min: 0.01 },
  is_recurring: { type: Boolean, default: false },
  recurring_frequency: {
    type: String,
    enum: ["monthly", "quarterly", "yearly", null],
    default: null,
  },
  donor_name: { type: String },
  is_anonymous: { type: Boolean, default: false },
  status: {
    type: String,
    enum: ["active", "completed", "expired"],
    default: "active",
  },
  created_date: { type: Date, default: Date.now },
  updated_date: { type: Date, default: Date.now },
});

DonationCartSchema.pre("save", function (next) {
  this.updated_date = Date.now();
  next();
});

module.exports = mongoose.model("DonationCart", DonationCartSchema);
