const express = require("express");
const mongoose = require("mongoose");
const shortid = require("shortid");

const app = express();
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/urlShortener", {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Schema
const urlSchema = new mongoose.Schema({
    originalUrl: String,
    shortId: String
});

const URL = mongoose.model("URL", urlSchema);

// Create Short URL
app.post("/shorten", async (req, res) => {
    const { originalUrl } = req.body;
    const shortId = shortid.generate();

    const newUrl = new URL({
        originalUrl,
        shortId
    });

    await newUrl.save();

    res.json({
        shortUrl: `http://localhost:3000/${shortId}`
    });
});

// Redirect
app.get("/:shortId", async (req, res) => {
    const url = await URL.findOne({ shortId: req.params.shortId });

    if (url) {
        return res.redirect(url.originalUrl);
    } else {
        res.status(404).send("URL not found");
    }
});

app.listen(3000, () => console.log("Server running on port 3000"));
