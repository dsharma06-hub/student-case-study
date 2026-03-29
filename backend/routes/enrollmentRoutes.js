const express = require("express");
const router = express.Router();

const Enrollment = require("../models/enrollment");

router.post("/", async (req, res) => {
  const enrollment = new Enrollment(req.body);
  await enrollment.save();
  res.json({ message: "Enrolled successfully" });
});

module.exports = router;
