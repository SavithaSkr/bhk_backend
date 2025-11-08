const mongoose = require("mongoose");

const HeroImageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  image_url: { type: String, required: true },
  is_active: { type: Boolean, default: true },
  display_order: { type: Number, default: 1 },
  alt_text: { type: String },
  created_date: { type: Date, default: Date.now },
  updated_date: { type: Date, default: Date.now },
});

HeroImageSchema.pre("save", function (next) {
  this.updated_date = Date.now();
  next();
});

module.exports = mongoose.model("HeroImage", HeroImageSchema);
