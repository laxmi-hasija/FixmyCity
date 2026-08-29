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
      password: hashPassword
    });

    res.status(201).json({
      message: "User registered Successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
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
    const token = jwt.sign(
  { id: existingUser._id },
  process.env.JWT_SECRET_KEY,
  { expiresIn: "1d" }
);

 return res.status(200).json({
  message: "Login successful",
  token,
  user: {
    id: existingUser._id,
    name: existingUser.name,
    email: existingUser.email
  }});
  } catch (error) {
    res.status(500).json({
      message: "Server Error"
     

    },
   console.log(error.response?.data || error.message));
  }
};

module.exports = { signup, login };