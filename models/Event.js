const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  date: { type: Date, required: true },
  time: { type: String },
  location: { type: String },
  image_url: { type: String },
  category: {
    type: String,
    enum: ["festival", "puja", "community", "special"],
    required: true,
  },
  is_featured: { type: Boolean, default: false },
  rsvp_google_form_url: { type: String },
  created_date: { type: Date, default: Date.now },
  updated_date: { type: Date, default: Date.now },
});

EventSchema.pre("save", function (next) {
  this.updated_date = Date.now();
  next();
});

module.exports = mongoose.model("Event", EventSchema);
