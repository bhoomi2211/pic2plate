const express = require("express");
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

router.get("/test-gemini", async (req, res) => {
  try {
    const result = await model.generateContent("Hello from Gemini!");
    const responseText = result.response.text();
    res.json({ response: responseText });
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "Gemini failed" });
  }
});

module.exports = router;
