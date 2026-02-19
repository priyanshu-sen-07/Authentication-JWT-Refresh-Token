require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(express.json());

// Root Route (for browser test)
app.get("/", (req, res) => {
  res.send("JWT Auth Server is running successfully 🚀");
});

// Auth Routes
app.use("/api/auth", authRoutes);

// Port
const PORT = process.env.PORT || 5000;

// Start Server (ONLY ONCE)
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

