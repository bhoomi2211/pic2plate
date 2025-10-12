const express = require('express');
const app = express();
const cors = require('cors');
const dotenv = require('dotenv');
const axios = require('axios');

dotenv.config();

app.use(cors({
  origin: ["http://localhost:3000"]
}));
app.use(express.json());

// ✅ Gemini Test API Route



// ✅ Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server started on port " + PORT);
});
