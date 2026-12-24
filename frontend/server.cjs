
const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const app = express();

app.use(cors());
app.use(express.json());

// Test backend
app.get("/", (req, res) => {
    res.send("VisionAI Backend is Running!");
});

// Pixabay image search
app.get("/api/images", async (req, res) => {
    try {
        const query = req.query.q;

        if (!query || !query.trim()) {
            return res.status(400).json({
                error: "Please enter a search term"
            });
        }

        const apiKey = process.env.PIXABAY_API_KEY;

        if (!apiKey) {
            return res.status(500).json({
                error: "Pixabay API key is missing"
            });
        }

        const url = new URL("https://pixabay.com/api/");

        url.searchParams.set("key", apiKey);
        url.searchParams.set("q", query.trim());
        url.searchParams.set("image_type", "photo");
        url.searchParams.set("per_page", "100");
        url.searchParams.set("order", "popular");
        url.searchParams.set("safesearch", "true");

        const response = await fetch(url);

        if (!response.ok) {
            console.error("Pixabay status:", response.status);

            return res.status(response.status).json({
                error: "Pixabay API request failed"
            });
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {
        console.error("Image search error:", error);

        res.status(500).json({
            error: "Failed to fetch images"
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`VisionAI server running on port ${PORT}`);
});
