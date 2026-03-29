const Course = require("../models/course");

exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    console.log(courses); // DEBUG
    res.json(courses);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching courses" });
  }
};

exports.addCourses = async (req, res) => {
  try {
    await Course.insertMany([
      { title: "Mathematics", description: "Basic Mathematics" },
      { title: "Physics", description: "Fundamentals of Physics" },
      { title: "Computer Science", description: "Programming Basics" }
    ]);
    res.send("Courses added");
  } catch {
    res.send("Courses already added");
  }
};