require("dotenv").config();
const mongoose = require("mongoose");

const HeroImage = require("../models/HeroImage");
const GoogleDriveImage = require("../models/GoogleDriveImage");
const VideoGalleryItem = require("../models/VideoGalleryItem");
const DonationCart = require("../models/DonationCart");
const ContactInquiry = require("../models/ContactInquiry");

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB for seeding.");

    // Clear existing data (optional, but good for clean seeds)
    await HeroImage.deleteMany({});
    await GoogleDriveImage.deleteMany({});
    await VideoGalleryItem.deleteMany({});
    await DonationCart.deleteMany({});
    await ContactInquiry.deleteMany({});
    console.log("Cleared existing data.");

    // Seed Hero Images (from your existing app, adjusted to local paths)
    const heroImages = [
      {
        title: "Hanuman Temple Entrance",
        image_url: "/assets/hanumanphoto.jpg",
        is_active: true,
        display_order: 1,
        alt_text: "Entrance of Sri Bhaktha Hanuman Temple",
      },
      {
        title: "Hanuman Murti",
        image_url: "/assets/hanumanmurti.jpg", // Assuming this is also a saved image
        is_active: true,
        display_order: 2,
        alt_text: "Statue of Lord Hanuman inside the temple",
      },
      {
        title: "Temple Interior",
        image_url: "/assets/templeinterior.jpg", // Assuming this is also a saved image
        is_active: true,
        display_order: 3,
        alt_text: "Interior view of the temple during a ceremony",
      },
    ];
    await HeroImage.insertMany(heroImages);
    console.log("Hero Images seeded.");

    // Seed Google Drive Images (from your existing app, adjusted to local paths)
    const galleryImages = [
      {
        title: "Diwali Celebration",
        google_drive_link: "/assets/diwali_celebration.jpg",
        description: "Devotees celebrating Diwali at the temple.",
        category: "Festivals",
      },
      {
        title: "Community Kitchen",
        google_drive_link: "/assets/community_kitchen.jpg",
        description: "Volunteers preparing food for Annadhanam.",
        category: "Community Events",
      },
      {
        title: "Abhishekam Ceremony",
        google_drive_link: "/assets/abhishekam.jpg",
        description: "Abhishekam ceremony in progress.",
        category: "Deities",
      },
      {
        title: "Temple Exterior",
        google_drive_link: "/assets/temple_exterior.jpg",
        description: "Outside view of the temple building.",
        category: "Temple Construction",
      },
      {
        title: "Hanuman Chalisa Path",
        google_drive_link: "/assets/hanumanchalisa.jpg",
        description: "Congregation during Hanuman Chalisa chanting.",
        category: "Festivals",
      },
    ];
    await GoogleDriveImage.insertMany(galleryImages);
    console.log("Google Drive Images seeded.");

    // Seed Video Gallery Items (from your existing app)
    const videoGalleryItems = [
      {
        title: "Hanuman Chalisa Live",
        youtube_url: "https://www.youtube.com/watch?v=A_F_G1e0YgI",
        description: "Live recording of Hanuman Chalisa chanting.",
        category: "Bhajan",
      },
      {
        title: "Diwali Special Pravachan",
        youtube_url: "https://www.youtube.com/watch?v=kRk64XW1F6Q",
        description: "Pravachan by Guru ji during Diwali.",
        category: "Pravachan",
      },
      {
        title: "Temple Grand Opening",
        youtube_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // Rick Astley for mock
        description: "Highlights from the temple's grand opening ceremony.",
        category: "Special Event",
      },
    ];
    await VideoGalleryItem.insertMany(videoGalleryItems);
    console.log("Video Gallery Items seeded.");

    console.log("Database seeding complete!");
  } catch (error) {
    console.error("Error during seeding:", error);
  } finally {
    mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
};

seedData();
