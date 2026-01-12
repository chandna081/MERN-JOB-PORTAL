const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");
const Job = require("./models/Job");

const app = express();

app.use(cors());
app.use(express.json());

// TEST
app.get("/", (req, res) => {
  res.send("Backend running");
});

// REGISTER
app.post("/register", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ message: "Registered" });
  } catch (err) {
    res.status(500).json({ message: "Error" });
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });
  if (!user) return res.status(401).json({ message: "Invalid" });
  res.json(user);
});
// POST JOB (Recruiter)
app.post("/jobs", async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.json({ message: "Job posted" });
  } catch (err) {
    res.status(500).json({ message: "Error posting job" });
  }
});

// GET JOBS (All users)
app.get("/jobs", async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
});


mongoose
  .connect("mongodb://127.0.0.1:27017/jobportal")
  .then(() => console.log("MongoDB connected"));

app.listen(5000, () => console.log("Server running on 5000"));
