const express = require("express");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const router = express.Router();
const dotenv = require('dotenv');
dotenv.config();
const genAI = new GoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});
 

router.get("/test-gemini", async (req, res) => {
  try {
    const result = await model.generateContent("Say hello in 3 cute words!");
    res.json({ response: result.response.text() });
  } catch (error) {
    console.log("Gemini NEW Error:", error);
    res.status(500).json({ error: "Gemini failed" });
  }
});


module.exports = router;
