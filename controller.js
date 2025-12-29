const Employee = require("../models/models");

const CreateEmployee = async (req, res) => {
  console.log("POST /sweedal/harsha-e");

  const { username, marks, password } = req.body;
  if (!username || !marks || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  try {
    const employee = new Employee({ username, marks, password });
    await employee.save();
    res.status(201).json({ message: "Employee created", employee });
  } catch (err) {
    console.error(" Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { CreateEmployee };