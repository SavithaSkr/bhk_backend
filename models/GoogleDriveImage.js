const mongoose = require("mongoose");

const GoogleDriveImageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  google_drive_link: { type: String, required: true },
  description: { type: String },
  category: {
    type: String,
    enum: ["Temple Construction", "Festivals", "Community Events", "Deities"],
    required: true,
  },
  created_date: { type: Date, default: Date.now },
  updated_date: { type: Date, default: Date.now },
});

GoogleDriveImageSchema.pre("save", function (next) {
  this.updated_date = Date.now();
  next();
});

module.exports = mongoose.model("GoogleDriveImage", GoogleDriveImageSchema);
