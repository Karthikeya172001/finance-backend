import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import recordRoutes from "./routes/recordRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";

dotenv.config();

const app = express();

// ✅ GLOBAL DEBUG (ADD THIS)
app.use((req, res, next) => {
console.log("➡️ REQUEST:", req.method, req.url);
next();
});


app.use((req, res, next) => {
console.log("HIT:", req.method, req.url);
next();
});

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Finance Backend API is running 🚀");
});


// ✅ ROUTES
app.use("/records", recordRoutes);
app.use("/dashboard", dashboardRoutes);

// ✅ DB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB connected"))
.catch(err => console.log(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});

