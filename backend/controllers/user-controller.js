const { default: mongoose } = require("mongoose");
const User = require("../models/adminSchema.js");

const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    console.log(name);

    if (!name || typeof name !== "string" || name.trim() === "") {
      return res
        .status(400)
        .json({ error: "Name is required and cannot be empty or null" });
    }
    if (!email || typeof email !== "string" || email.trim() === "") {
      return res
        .status(400)
        .json({ error: "Email is required and cannot be empty or null" });
    }
    if (!password || typeof password !== "string" || password.trim() === "") {
      return res
        .status(400)
        .json({ error: "Password is required and cannot be empty or null" });
    }
    if (!role || !mongoose.Types.ObjectId.isValid(role)) {
      return res.status(400).json({ error: "Valid role ID is required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ error: "User with this email already exists" });
    }

    const newUser = new User({
      name,
      email,
      password,
      role,
    });

    const result = await newUser.save();
    return res.send(result);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().populate("role");
    if (users.length > 0) {
      return res.send(users);
    } else {
      return res.status(404).json({ message: "No users found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    await User.findByIdAndDelete(id);
    return res.send({ message: "User deleted successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { createUser, getAllUsers, deleteUser };
