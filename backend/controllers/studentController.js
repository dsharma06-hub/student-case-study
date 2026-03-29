const Student = require("../models/student");

exports.register = async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json({ message: "Registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error registering student" });
  }
};

exports.login = async (req, res) => {
  try {
    const student = await Student.findOne({
      email: req.body.email,
      password: req.body.password
    });

    if (!student) {
      return res.json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login successful", student });
  } catch (err) {
    res.status(500).json({ message: "Error logging in" });
  }
};