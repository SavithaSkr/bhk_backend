const mongoose = require("mongoose");

const DonationSchema = new mongoose.Schema({
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, required: true, trim: true },
  address_line1: { type: String },
  address_line2: { type: String },
  city: { type: String },
  state: { type: String },
  country: { type: String, default: "USA" },
  zip_code: { type: String },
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
  is_anonymous: { type: Boolean, default: false },
  status: {
    type: String,
    enum: ["pending", "completed", "failed"],
    default: "pending",
  },
  created_date: { type: Date, default: Date.now },
  updated_date: { type: Date, default: Date.now },
});

DonationSchema.pre("save", function (next) {
  this.updated_date = Date.now();
  next();
});

module.exports = mongoose.model("Donation", DonationSchema);
