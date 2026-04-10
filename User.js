const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  enrollment: String,
  branch: String,
  className: String,
  phone: String
});

module.exports = mongoose.model("User", userSchema);