const express = require("express");
const router = express.Router();
const axios = require("axios");
const { format } = require("date-fns");

// Helper function to extract image URLs from event descriptions
function extractImageFromDescription(description) {
  if (!description) return null;
  const imageUrlRegex = /https?:\/\/[^\s]+\.(jpg|jpeg|png|gif|webp)/gi;
  const matches = description.match(imageUrlRegex);
  return matches ? matches[0] : null;
}

// GET events from Google Calendar
router.get("/", async (req, res) => {
  try {
    const GOOGLE_CALENDAR_API_KEY = process.env.GOOGLE_CALENDAR_API_KEY;
    const GOOGLE_CALENDAR_ID = process.env.GOOGLE_CALENDAR_ID;

    if (!GOOGLE_CALENDAR_API_KEY || !GOOGLE_CALENDAR_ID) {
      console.warn(
        "Google Calendar API keys not configured. Returning mock events."
      );
      return res.status(200).json({
        success: true,
        events: [
          {
            id: "mock-event-1",
            title: "Mock Festival",
            description:
              "This is a mock event because Google Calendar API keys are not set up.",
            date: format(new Date(), "yyyy-MM-dd"),
            time: "10:00 AM",
            location: "Temple Hall",
            image_url: "/assets/hanumanphoto1.jpg",
            category: "festival",
            googleCalendarLink: "#",
            startDateTime: new Date().toISOString(),
            endDateTime: new Date(
              new Date().setHours(new Date().getHours() + 2)
            ).toISOString(),
          },
          {
            id: "mock-event-2",
            title: "Mock Puja",
            description:
              "Another mock event. Configure your Google Calendar API keys!",
            date: format(
              new Date(new Date().setDate(new Date().getDate() + 7)),
              "yyyy-MM-dd"
            ),
            time: "06:00 PM",
            location: "Main Sanctum",
            image_url: "/assets/temple1.jpg",
            category: "puja",
            googleCalendarLink: "#",
            startDateTime: new Date(
              new Date().setDate(new Date().getDate() + 7)
            ).toISOString(),
            endDateTime: new Date(
              new Date().setDate(new Date().getDate() + 7)
            ).toISOString(),
          },
        ],
        totalEvents: 2,
        message:
          "Using mock events due to missing Google Calendar API configuration.",
      });
    }

    const now = new Date();
    const timeMin = now.toISOString();
    const threeMonthsFromNow = new Date();
    threeMonthsFromNow.setMonth(threeMonthsFromNow.getMonth() + 3);
    const timeMax = threeMonthsFromNow.toISOString();

    const calendarUrl =
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(
        GOOGLE_CALENDAR_ID
      )}/events?` +
      `key=${GOOGLE_CALENDAR_API_KEY}&` +
      `timeMin=${timeMin}&` +
      `timeMax=${timeMax}&` +
      `singleEvents=true&` +
      `orderBy=startTime&` +
      `maxResults=10`;

    const response = await axios.get(calendarUrl);
    const calendarData = response.data;

    const formattedEvents =
      calendarData.items
        ?.map((event) => {
          const startDate = event.start?.date || event.start?.dateTime;
          let eventDate = startDate;
          let eventTime = "All Day";

          if (event.start?.dateTime) {
            const startDateTime = new Date(event.start.dateTime);
            eventDate = format(startDateTime, "yyyy-MM-dd");
            eventTime = startDateTime.toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
              hour12: true,
            });
          }

          return {
            id: event.id,
            title: event.summary || "Untitled Event",
            description: event.description || "",
            date: eventDate,
            time: eventTime,
            location: event.location || "Sri Bhaktha Hanuman Temple",
            category: "temple-event", // Assign a default category or derive from tags
            is_featured: true,
            image_url:
              extractImageFromDescription(event.description) ||
              "/assets/placeholder-event.jpg", // Use a local placeholder
            googleCalendarLink: event.htmlLink,
            startDateTime: event.start?.dateTime || event.start?.date,
            endDateTime: event.end?.dateTime || event.end?.date,
          };
        })
        .filter((event) => {
          const eventStart = new Date(event.startDateTime);
          return eventStart >= now;
        }) || [];

    res.json({
      success: true,
      events: formattedEvents.slice(0, 10),
      totalEvents: formattedEvents.length,
    });
  } catch (error) {
    console.error(
      "Error fetching Google Calendar events:",
      error.response?.data || error.message
    );
    res.status(500).json({
      success: false,
      message: "Failed to fetch calendar events",
      details: error.response?.data || error.message,
      events: [], // Return empty array on error
    });
  }
});

module.exports = router;
