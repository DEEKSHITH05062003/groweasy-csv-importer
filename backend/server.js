require("dotenv").config();
const express = require("express");
const cors = require("cors");
const uploadRoute = require("./routes/uploads");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/upload", uploadRoute);

app.get("/", (req, res) => {
  res.json({
    message: "Backend is working!"
  });
});

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Frontend connected successfully!"
  });
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});