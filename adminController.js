const Admin = require("../models/Admin");

exports.loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@gmail.com" && password === "1234") {
    return res.json({ message: "Login Success" });
  }

  res.status(401).json({ message: "Invalid credentials" });
};