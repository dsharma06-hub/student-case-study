const express = require("express");
const router = express.Router();

const Course = require("../models/course");

// GET courses
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

// ADD courses
router.get("/add", async (req, res) => {
  await Course.insertMany([
    { title: "Mathematics", description: "Basic Mathematics" },
    { title: "Physics", description: "Fundamentals of Physics" },
    { title: "Computer Science", description: "Programming Basics" }
  ]);
  res.send("Courses added");
});

module.exports = router;