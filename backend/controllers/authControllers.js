const bcrypt = require("bcryptjs");
const User = require("../models/User");
const jwt = require("jsonwebtoken");


const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User Already exists"
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashPassword,
      role: "citizen"
    });

    res.status(201).json({
      message: "User registered Successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error("Signup Error:", error.message);
    res.status(500).json({
      message: "Server Error"
    });
  }
};
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!isPasswordCorrect) {
      return res.status(400).json({
        message: "Invalid password"
      });
    }

    // Check if the user is blocked
    if ((existingUser.status || "").toLowerCase() === "blocked") {
      return res.status(403).json({
        message: "Your account has been blocked by the administrator.",
      });
    }

    // Determine role (use saved role or identify by admin in email)
    const role =
      existingUser.role ||
      (existingUser.email.toLowerCase().includes("admin")
        ? "admin"
        : "citizen");

    // If role is detected as admin and not yet saved in DB, update it
    if (role === "admin" && existingUser.role !== "admin") {
      existingUser.role = "admin";
      await existingUser.save();
    }

    const token = jwt.sign(
      { id: existingUser._id, role },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1d" }
    );

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
        role,
        status: existingUser.status || "Active"
      }
    });
  } catch (error) {
    console.error("Login Error:", error.message);
    return res.status(500).json({
      message: "Server Error"
    });
  }
};

module.exports = { signup, login };