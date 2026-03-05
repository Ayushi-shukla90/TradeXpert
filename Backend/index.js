const express = require("express");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/insta")
  .then(() => console.log("✅ DB connected"))
  .catch(err => console.log("DB Error:", err));

/* ================= USER SCHEMA ================= */

const userSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  passWord: {
    type: String,
    required: true
  },
  followers: {
    type: Array,
    default: []
  }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

/* ================= ROUTES ================= */

app.get("/", (req, res) => {
  res.send("Server Running");
});

/* ================= SIGNUP ================= */

app.post("/signup", async (req, res) => {
  try {
    const { userName, email, passWord } = req.body;

    if (!userName || !email || !passWord) {
      return res.status(400).json({ msg: "All fields required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const hashedPass = await bcrypt.hash(passWord, 10);

    const newUser = new User({
      userName,
      email,
      passWord: hashedPass
    });

    await newUser.save();

    res.status(201).json({ msg: "Account created successfully" });

  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ msg: "Signup error", error: error.message });
  }
});

/* ================= LOGIN ================= */

app.post("/login", async (req, res) => {
  try {
    const { email, passWord } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    const isMatch = await bcrypt.compare(passWord, user.passWord);
    if (!isMatch) {
      return res.status(401).json({ msg: "Invalid credentials" });
    }

    const token = jwt.sign(
      { _id: user._id, email: user.email },
      "SECRET123",
      { expiresIn: "1h" }
    );

    res.json({
      msg: "Login successful",
      token,
      user: {
        _id: user._id,
        userName: user.userName,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ msg: "Login error", error: error.message });
  }
});

/* ================= SERVER ================= */

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});