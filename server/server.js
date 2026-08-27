const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes Import
const authRoutes = require("./routes/authRoutes");
const expenseRoutes = require("./routes/expenseRoutes");

console.log("✅ authRoutes Imported");
console.log("✅ expenseRoutes Imported");

// Routes Use
app.use("/api/auth", authRoutes);
app.use("/api/expenses", expenseRoutes);

// Test Route
app.get("/api/test", (req, res) => {
  res.send("Server Working");
});

// Home Route
app.get("/", (req, res) => {
  res.send("Expense Tracker Backend Running");
});

// MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");
  })
  .catch((err) => {
    console.log("❌ MongoDB Error");
    console.log(err);
  });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});