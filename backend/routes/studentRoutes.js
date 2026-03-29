const express = require("express");
const router = express.Router();

const Student = require("../models/student");

router.post("/register", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json({ message: "Registered successfully" });
});

router.post("/login", async (req, res) => {
  const student = await Student.findOne(req.body);

  if (!student) {
    return res.json({ message: "Invalid credentials" });
  }

  res.json({ message: "Login successful", student });
});

module.exports = router;
