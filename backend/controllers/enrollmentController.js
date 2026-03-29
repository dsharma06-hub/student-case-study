const Enrollment = require("../models/enrollment");

exports.enroll = async (req, res) => {
  try {
    const enrollment = new Enrollment(req.body);
    await enrollment.save();
    res.json({ message: "Enrolled successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error enrolling" });
  }
};
