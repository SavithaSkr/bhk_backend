const mongoose = require("mongoose");

const VideoGalleryItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  youtube_url: { type: String, required: true },
  description: { type: String },
  category: {
    type: String,
    enum: ["Pravachan", "Bhajan", "Festival", "Special Event"],
    required: true,
  },
  created_date: { type: Date, default: Date.now },
  updated_date: { type: Date, default: Date.now },
});

VideoGalleryItemSchema.pre("save", function (next) {
  this.updated_date = Date.now();
  next();
});

module.exports = mongoose.model("VideoGalleryItem", VideoGalleryItemSchema);
