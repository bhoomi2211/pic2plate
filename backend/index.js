const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('./connectiion'); // keep if that filename is correct
const userRouter = require('./routes/UserRouter');
const GeminiRouter = require('./routes/GeminiRouter');
const TestRouter = require('./routes/TestRouter');

console.log("key", process.env.GEMINI_API_KEY);

const port = 5000;

// middlewares
app.use(cors({
  origin: ["http://localhost:3000"]
}));

app.use(express.json());

// register routes
app.use('/user', userRouter);
app.use('/api', GeminiRouter);
app.use('/test', TestRouter);

app.listen(port, () => {
  console.log("server started");
});



