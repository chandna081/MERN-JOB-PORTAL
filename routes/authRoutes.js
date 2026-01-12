router.post("/register", async (req, res) => {
  try {
    console.log("REGISTER BODY:", req.body);

    const user = new User(req.body);
    await user.save();

    res.json({ message: "User registered successfully" });
  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ message: "Backend error" });
  }
});
