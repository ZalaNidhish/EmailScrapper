const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

// 👇 our scraping endpoint
app.post("/scrape", async (req, res) => {
  const { url } = req.body;

  try {
    // 1. Fetch page content
    const response = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });
    const html = response.data;

    // 2. Regex to find emails
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/g;
    const emails = html.match(emailRegex) || [];

    // 3. Remove duplicates
    const uniqueEmails = [...new Set(emails)];

    // 4. Send back result
    res.json({ emails: uniqueEmails });
  } catch (error) {
    console.error("Error scraping:", error.message);
    res.status(500).json({ error: "Failed to scrape emails" });
  }
});

app.listen(5000, () =>
  console.log("✅ Server running on http://localhost:5000")
);
