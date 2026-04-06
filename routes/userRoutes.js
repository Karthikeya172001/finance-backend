import express from "express";
import User from "../models/User.js";

const router = express.Router();

// ✅ CREATE USER (NO AUTH)
router.post("/", async (req, res) => {
try {
const { name, email, role } = req.body;

// basic validation
if (!name || !email || !role) {
return res.status(400).json({ error: "All fields required" });
}

const user = await User.create({
name,
email,
role
});

res.status(201).json(user);

} catch (err) {
res.status(500).json({ error: "Server error" });
}
});

// ✅ GET USERS (NO AUTH for now)
router.get("/", async (req, res) => {
try {
const users = await User.find();
res.json(users);

} catch (err) {
res.status(500).json({ error: "Server error" });
}
});

export default router;