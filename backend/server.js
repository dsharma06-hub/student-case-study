const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// =======================
// IMPORT ROUTES
// =======================
const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");

// =======================
// USE ROUTES
// =======================
app.use("/api/students", studentRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/enroll", enrollmentRoutes);

// =======================
// MONGODB CONNECTION
// =======================
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// =======================
// TEST ROUTE
// =======================
app.get("/", (req, res) => {
  res.send("Server is running");
});

// =======================
// SERVER START
// =======================
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
