import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "./models/userSchema.js";
import Note from "./models/noteSchema.js";
import verifyToken from "./middleware/verifyToken.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log(" Connected to MongoDB"))
  .catch((err) => console.log(" MongoDB Connection Error:", err));

// madarja-bala routes AUTH ke hain 

// Signup
app.post("/signup", async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.json({ status: false, message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    res.json({ status: true, message: "User registered successfully", data: newUser });
  } catch (error) {
    res.json({ status: false, message: error.message || "Internal Server Error" });
  }
});

// Login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.json({ status: false, message: "User not found" });

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.json({ status: false, message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    const userData = { ...user._doc };
    delete userData.password;

    res.json({ status: true, message: "Login successful", token, data: userData });
  } catch (error) {
    res.json({ status: false, message: error.message || "Internal Server Error" });
  }
});

// // Get User Profile
// app.get("/profile", verifyToken, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id).select("-password");
//     if (!user) return res.json({ status: false, message: "User not found" });

//     res.json({ status: true, data: user });
//   } catch (error) {
//     res.json({ status: false, message: error.message });
//   }
// });

// neeche CRUD operation perform kia gya hai 

// Create 
app.post("/notes", verifyToken, async (req, res) => {
  try {
    const { content } = req.body;
    const note = await Note.create({
      userId: req.user.id,
    
      content,
    });
    res.json({ status: true, message: "Note created successfully", data: note });
  } catch (error) {
    res.json({ status: false, message: error.message });
  }
});

// Get All Notes 
app.get("/notes", verifyToken, async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json({ status: true, data: notes });
  } catch (error) {
    res.json({ status: false, message: error.message });
  }
});

// Get Single 
// app.get("/notes/:id", verifyToken, async (req, res) => {
//   try {
//     const note = await Note.findOne({ _id: req.params.id, userId: req.user.id });
//     if (!note) return res.json({ status: false, message: "Note not found" });

//     res.json({ status: true, data: note });
//   } catch (error) {
//     res.json({ status: false, message: error.message });
//   }
// });

// Update 
app.put("/notes/:id", verifyToken, async (req, res) => {
  try {
    const {  content } = req.body;
    const updatedNote = await Note.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      {  content },
      { new: true }
    );

    if (!updatedNote)
      return res.json({ status: false, message: "Note not found or unauthorized" });

    res.json({ status: true, message: "Note updated successfully", data: updatedNote });
  } catch (error) {
    res.json({ status: false, message: error.message });
  }
});

// Delete 
app.delete("/notes/:id", verifyToken, async (req, res) => {
  try {
    const deletedNote = await Note.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!deletedNote)
      return res.json({ status: false, message: "Note not found or unauthorized" });

    res.json({ status: true, message: "Note deleted successfully" });
  } catch (error) {
    res.json({ status: false, message: error.message });
  }
});


app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
