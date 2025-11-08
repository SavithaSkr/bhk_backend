const express = require("express");
const router = express.Router();
const axios = require("axios");
const { format, addDays, getISOWeek, getDay, startOfDay } = require("date-fns");

// This function will either use an external API (if PANCHANGAM_API_KEY is set)
// or generate mock/calculated data.
router.get("/", async (req, res) => {
  const today = startOfDay(new Date()); // Ensure consistent date for calculations

  // Mock data for Panchangam - replace with actual API call if you have a key
  const generatePanchangamData = (date) => {
    const tithis = [
      "Pratipada",
      "Dwitiya",
      "Tritiya",
      "Chaturthi",
      "Panchami",
      "Shashthi",
      "Saptami",
      "Ashtami",
      "Navami",
      "Dashami",
      "Ekadashi",
      "Dwadashi",
      "Trayodashi",
      "Chaturdashi",
      "Purnima",
      "Amavasya", // Added Amavasya for completeness
    ];

    const nakshatras = [
      "Ashwini",
      "Bharani",
      "Krittika",
      "Rohini",
      "Mrigashira",
      "Ardra",
      "Punarvasu",
      "Pushya",
      "Ashlesha",
      "Magha",
      "Purva Phalguni",
      "Uttara Phalguni",
      "Hasta",
      "Chitra",
      "Swati",
      "Vishakha",
      "Anuradha",
      "Jyeshtha",
      "Mula",
      "Purva Ashadha",
      "Uttara Ashadha",
      "Shravana",
      "Dhanishta",
      "Shatabhisha",
      "Purva Bhadrapada",
      "Uttara Bhadrapada",
      "Revati",
    ];

    const yogas = [
      "Vishkumbha",
      "Priti",
      "Ayushman",
      "Saubhagya",
      "Shobhana",
      "Atiganda",
      "Sukarma",
      "Dhriti",
      "Shula",
      "Ganda",
      "Vriddhi",
      "Dhruva",
      "Vyaghata",
      "Harshana",
      "Vajra",
    ];

    // Simple pseudo-random calculation based on day of year
    const dayOfYear =
      (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24);

    return {
      date: format(date, "dd-MM-yyyy"),
      formattedDate: format(date, "EEEE, d MMMM yyyy"),
      tithi: tithis[Math.floor(dayOfYear * 1.23) % tithis.length], // Pseudo-random
      nakshatra: nakshatras[Math.floor(dayOfYear * 0.78) % nakshatras.length],
      yoga: yogas[Math.floor(dayOfYear * 0.55) % yogas.length],
      karana: [
        "Bava",
        "Balava",
        "Kaulava",
        "Taitila",
        "Gara",
        "Vanija",
        "Vishti",
      ][Math.floor(dayOfYear * 0.3) % 7],
      sunrise: "06:45 AM", // Fixed for simplicity
      sunset: "06:30 PM", // Fixed for simplicity
      moonrise: "09:15 AM",
      moonset: "10:45 PM",
      paksha:
        Math.floor(dayOfYear / 15) % 2 === 0
          ? "Shukla Paksha"
          : "Krishna Paksha",
    };
  };

  const generateAuspiciousDays = (currentDate) => {
    const events = [];
    // Simulate next few Purnima, Amavasya, Ekadashi, Pradosham

    // Purnima (Full Moon) - Approx 15th of lunar month, let's simulate as 15th of Gregorian month
    let purnimaDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      15
    );
    if (purnimaDate < currentDate)
      purnimaDate.setMonth(purnimaDate.getMonth() + 1); // If past, get next month's

    // Amavasya (New Moon) - Approx 30th of lunar month, let's simulate as 30th of Gregorian month
    let amavasyaDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      30
    );
    if (amavasyaDate < currentDate)
      amavasyaDate.setMonth(amavasyaDate.getMonth() + 1);

    // Ekadashi - Approx 11th and 26th of lunar month
    let ekadashi1 = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      11
    );
    let ekadashi2 = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      26
    );
    if (ekadashi1 < currentDate) ekadashi1.setMonth(ekadashi1.getMonth() + 1);
    if (ekadashi2 < currentDate) ekadashi2.setMonth(ekadashi2.getMonth() + 1);

    // Pradosham - Approx 13th day of each fortnight
    let pradosham1 = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      13
    );
    let pradosham2 = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      28
    );
    if (pradosham1 < currentDate)
      pradosham1.setMonth(pradosham1.getMonth() + 1);
    if (pradosham2 < currentDate)
      pradosham2.setMonth(pradosham2.getMonth() + 1);

    [
      purnimaDate,
      amavasyaDate,
      ekadashi1,
      ekadashi2,
      pradosham1,
      pradosham2,
    ].forEach((d) => {
      if (
        d.getMonth() === currentDate.getMonth() ||
        d.getMonth() === (currentDate.getMonth() + 1) % 12 ||
        d.getMonth() === (currentDate.getMonth() + 2) % 12
      ) {
        // up to 3 months out
        const timeDiff = d.getTime() - currentDate.getTime();
        const daysLeft = Math.ceil(timeDiff / (1000 * 3600 * 24));
        if (daysLeft >= 0 && daysLeft <= 90) {
          // Max 90 days out
          let name;
          if (
            d.getDate() === purnimaDate.getDate() &&
            d.getMonth() === purnimaDate.getMonth()
          )
            name = "Pournami (Full Moon)";
          else if (
            d.getDate() === amavasyaDate.getDate() &&
            d.getMonth() === amavasyaDate.getMonth()
          )
            name = "Amavasya (New Moon)";
          else if (
            (d.getDate() === ekadashi1.getDate() &&
              d.getMonth() === ekadashi1.getMonth()) ||
            (d.getDate() === ekadashi2.getDate() &&
              d.getMonth() === ekadashi2.getMonth())
          )
            name = "Ekadashi";
          else if (
            (d.getDate() === pradosham1.getDate() &&
              d.getMonth() === pradosham1.getMonth()) ||
            (d.getDate() === pradosham2.getDate() &&
              d.getMonth() === pradosham2.getMonth())
          )
            name = "Pradosham";
          else name = "Special Day"; // Fallback

          events.push({
            name: name,
            date: format(d, "yyyy-MM-dd"),
            daysLeft: daysLeft,
            isToday: daysLeft === 0,
            isSoon: daysLeft > 0 && daysLeft <= 7, // Within a week
          });
        }
      }
    });

    // Filter out duplicates and sort
    const uniqueEvents = Array.from(
      new Set(events.map((e) => e.name + e.date))
    ).map((s) => events.find((e) => e.name + e.date === s));
    return uniqueEvents.sort((a, b) => a.daysLeft - b.daysLeft);
  };

  try {
    const PANCHANGAM_API_KEY = process.env.PANCHANGAM_API_KEY;

    if (PANCHANGAM_API_KEY) {
      // Placeholder for an actual external Panchangam API call
      // You would replace this with the actual API endpoint and parameters
      // For example, if using Drik Panchang:
      // const apiResponse = await axios.get(`https://www.drikpanchang.com/api/v1/panchang`, {
      //     params: {
      //         api_key: PANCHANGAM_API_KEY,
      //         city: 'Indianapolis', // Or a configured city
      //         date: format(today, 'yyyy/MM/dd')
      //     }
      // });
      // Process apiResponse.data into the desired format
      // For now, it falls back to mock data even if key is present but no actual API call is made.
      console.warn(
        "Panchangam API Key found, but no direct API integration is implemented. Using mock data."
      );
    }

    const panchangam = generatePanchangamData(today);
    const auspiciousDays = generateAuspiciousDays(today);

    res.json({
      success: true,
      panchangam: panchangam,
      auspiciousDays: auspiciousDays,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error(
      "Error fetching Panchangam data from external API:",
      error.message
    );
    // Fallback to mock data on API error
    const panchangam = generatePanchangamData(today);
    const auspiciousDays = generateAuspiciousDays(today);
    res.status(200).json({
      success: true,
      panchangam: panchangam,
      auspiciousDays: auspiciousDays,
      lastUpdated: new Date().toISOString(),
      message: "Using mock/calculated data due to external API error.",
    });
  }
});

module.exports = router;
