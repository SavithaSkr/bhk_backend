require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());

// CORS configuration - allow frontend to access backend
app.use(
  cors({
    origin:
      process.env.NODE_ENV === "production"
        ? "https://your-production-frontend-domain.com"
        : "http://localhost:5173", // Adjust this if your frontend runs on a different port
    credentials: true,
  })
);

// Logging
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB Atlas");
  })
  .catch((error) => {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1); // Exit process with failure
  });

// Routes
app.use("/api/hero-images", require("./routes/heroImages"));
app.use("/api/google-drive-images", require("./routes/googleDriveImages"));
app.use("/api/video-gallery", require("./routes/videoGallery"));
app.use("/api/donations", require("./routes/donations"));
app.use("/api/donation-cart", require("./routes/donationCart"));
app.use("/api/contact-inquiries", require("./routes/contactInquiries"));
app.use("/api/events", require("./routes/events"));
app.use("/api/panchangam", require("./routes/panchangam"));

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Temple API is running",
    timestamp: new Date().toISOString(),
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || "Something went wrong!",
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`🚀 Temple API server running on port ${PORT}`);
  console.log(`📱 Frontend should connect to: http://localhost:${PORT}`);
});
