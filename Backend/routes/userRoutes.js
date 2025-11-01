import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userSchema from "../models/userSchema.js";

const router = express.Router();

// Signup
router.post("/signup", async (req, res) => {
  try {
    const { name, age, email, password } = req.body;
    if (!email || !password)
      return res.json({ message: "Missing required fields", status: false });

    const existing = await userSchema.findOne({ email });
    if (existing)
      return res.json({ message: "Email already registered", status: false });

    const hashed = await bcrypt.hash(password, 10);
    await userSchema.create({ name, age, email, password: hashed });

    res.json({ message: "User registered successfully", status: true });
  } catch (err) {
    res.json({ message: err.message || "Signup failed", status: false });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userSchema.findOne({ email });
    if (!user) return res.json({ message: "Invalid credentials", status: false });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.json({ message: "Invalid credentials", status: false });

    const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "24h",
    });

    res.json({ message: "Login successful", status: true, token });
  } catch (err) {
    res.json({ message: err.message || "Login failed", status: false });
  }
});

export default router;
