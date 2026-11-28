const User = require("../models/User");

exports.getUsers = async (req, res) => {
  const users = await User.find().select("-password");

  res.json(users);
};

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  res.json(user);
};

exports.deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "User deleted successfully" });
};

exports.updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  ).select("-password -__v");

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};