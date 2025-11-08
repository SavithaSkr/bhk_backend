const mongoose = require("mongoose");

const ContactInquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, trim: true, lowercase: true },
  phone: { type: String, trim: true },
  inquiry_type: {
    type: String,
    enum: [
      "Priest Booking",
      "Temple Pooja services",
      "Upcoming Programs",
      "Donations",
      "Refunds",
      "Suggestions",
      "Complaints",
      "Other",
    ],
    required: true,
  },
  details: { type: String, required: true },
  status: {
    type: String,
    enum: ["new", "in_progress", "resolved"],
    default: "new",
  },
  created_date: { type: Date, default: Date.now },
  updated_date: { type: Date, default: Date.now },
});

ContactInquirySchema.pre("save", function (next) {
  this.updated_date = Date.now();
  next();
});

module.exports = mongoose.model("ContactInquiry", ContactInquirySchema);
